import { usePanel, type PanelAction } from '../hooks/usePanel'
import { operators } from '../services'
import { loginInput, operatorInput } from '../utils/forms'
import { Dialog, FormDialog } from './Dialog'
import { NewPerson, PersonDetail } from './PersonDialogs'
import { NewVehicle, VehicleChange, VehicleDetail } from './VehicleDialogs'

function OperatorForm({ login }: { login: boolean }) {
  const { close, notify } = usePanel()
  return (
    <FormDialog
      title={login ? 'Ingreso de operador' : 'Nuevo operador'}
      submitLabel={login ? 'Validar credenciales' : 'Crear operador'}
      onSubmit={async (data) => {
        if (login) {
          await operators.login(loginInput(data))
          notify('Credenciales de operador válidas.')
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
      <label>
        UID de tarjeta
        <input required name="cardUid" maxLength={64} autoComplete="off" />
      </label>
      <label>
        Contraseña
        <input
          type="password"
          name="password"
          required
          maxLength={255}
          autoComplete={login ? 'current-password' : 'new-password'}
        />
      </label>
      {login && (
        <p className="hint">
          La API comprueba las credenciales sin abrir una sesión web. Tres intentos fallidos acumulados
          bloquean al operador.
        </p>
      )}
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
    case 'login':
      return <OperatorForm login={action.kind === 'login'} />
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
            <p>El personal del acceso se registra por separado, con usuario, tarjeta y contraseña.</p>
          </div>
        </Dialog>
      )
  }
}
