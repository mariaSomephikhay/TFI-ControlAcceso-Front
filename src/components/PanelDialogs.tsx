import { usePanel, type PanelAction } from '../hooks/usePanel'
import { useQueryClient } from '@tanstack/react-query'
import { sessionKey } from '../hooks/useWebSession'
import { operators, webAuth } from '../services'
import { cardLoginInput, operatorInput, pinInput } from '../utils/forms'
import { Dialog, FormDialog } from './Dialog'
import { NewPerson, PersonDetail } from './PersonDialogs'
import { NewVehicle, VehicleChange, VehicleDetail } from './VehicleDialogs'

function PinField({ confirm = false }: { confirm?: boolean }) {
  return (
    <label>
      {confirm ? 'Repetí el PIN' : 'PIN de la tarjeta'}
      <input
        type="password"
        name={confirm ? 'confirmation' : 'pinCard'}
        inputMode="numeric"
        pattern="[0-9]{1,12}"
        title="Entre 1 y 12 dígitos"
        maxLength={12}
        required
        autoComplete="off"
      />
    </label>
  )
}

function MyCard() {
  const { close, notify } = usePanel()
  const client = useQueryClient()
  return (
    <FormDialog
      title="PIN de mi tarjeta"
      submitLabel="Guardar PIN"
      onSubmit={async (data) => {
        await webAuth.changePin(pinInput(data))
        await client.invalidateQueries({ queryKey: sessionKey })
        close()
        notify('PIN de tarjeta actualizado.')
      }}
    >
      <label>
        Contraseña web actual
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          maxLength={255}
        />
      </label>
      <PinField />
      <PinField confirm />
      <p className="hint">
        Elegí un PIN de hasta 12 dígitos, distinto de tu contraseña web. Se conservan los ceros
        iniciales.
      </p>
    </FormDialog>
  )
}

function OperatorForm({ login }: { login: boolean }) {
  const { close, notify } = usePanel()
  return (
    <FormDialog
      title={login ? 'Validar tarjeta' : 'Nuevo operador'}
      submitLabel={login ? 'Validar tarjeta' : 'Crear operador'}
      onSubmit={async (data) => {
        if (login) {
          await operators.login(cardLoginInput(data))
          notify('Tarjeta y PIN válidos.')
        } else {
          await operators.create(operatorInput(data))
          notify('Operador registrado.')
        }
        close()
      }}
    >
      {!login && (
        <label>
          Usuario
          <input required name="username" maxLength={100} autoComplete="off" />
        </label>
      )}
      {!login && (
        <label>
          Contraseña web
          <input type="password" name="password" required maxLength={255} autoComplete="new-password" />
        </label>
      )}
      <label>
        UID de tarjeta
        <input required name="cardUid" maxLength={64} autoComplete="off" />
      </label>
      <PinField />
      {login && <p className="hint">Tres intentos fallidos acumulados bloquean al operador.</p>}
    </FormDialog>
  )
}

export function PanelDialogs({ action }: { action: PanelAction }) {
  switch (action.kind) {
    case 'newCar':
    case 'import':
      return <NewVehicle {...action} />
    case 'newPerson':
      return <NewPerson next={action.next} />
    case 'person':
      return <PersonDetail id={action.id} />
    case 'car':
      return <VehicleDetail id={action.id} />
    case 'edit':
    case 'delete':
      return <VehicleChange {...action} />
    case 'operator':
    case 'cardLogin':
      return <OperatorForm login={action.kind === 'cardLogin'} />
    case 'pin':
      return <MyCard />
    case 'help':
      return (
        <Dialog title="Guía de uso">
          <div className="fields guide">
            <h3>1. Cargá un titular</h3>
            <p>
              En Titulares, registrá a la persona responsable del vehículo. Puede tener varios autos a su
              nombre.
            </p>
            <h3>2. Asociá los vehículos</h3>
            <p>
              Elegí Nuevo vehículo para agregar una patente o Importar CSV para cargar varias del mismo
              titular.
            </p>
            <h3>3. Consultá o modificá una patente</h3>
            <p>En Vehículos, buscá la patente y abrí su detalle para editarla o darla de baja.</p>
            <h3>Operadores</h3>
            <p>
              El usuario y la contraseña permiten ingresar al panel. El UID de la tarjeta y el PIN se
              usan en el lector.
            </p>
          </div>
        </Dialog>
      )
  }
}
