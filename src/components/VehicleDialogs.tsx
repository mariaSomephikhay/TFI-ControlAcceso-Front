import { useQueryClient } from '@tanstack/react-query'
import { Pencil, Trash2, UserPlus } from 'lucide-react'
import { usePanel, type VehicleAction } from '../hooks/usePanel'
import { usePeople, useCar } from '../hooks/useRecords'
import type { PlateDetail } from '../models/contracts'
import { cars } from '../services'
import { fullName } from '../utils/records'
import { carInput, field, ownerId } from '../utils/forms'
import { Timestamp } from './CarTable'
import { Dialog, FormDialog } from './Dialog'
import { Failure, Loading } from './States'

function PlateField({ number }: { number?: string }) {
  return (
    <label>
      Patente
      <input
        name="numero"
        placeholder="Ej. AB123CD"
        required
        maxLength={16}
        defaultValue={number}
        autoCapitalize="characters"
      />
    </label>
  )
}

export function NewVehicle({ kind, personId }: VehicleAction) {
  const query = usePeople()
  const cache = useQueryClient()
  const { open, close, notify } = usePanel()
  const importing = kind === 'import'
  const title = importing ? 'Importar patentes' : 'Nuevo vehículo'

  if (!query.data?.length)
    return (
      <Dialog title={title}>
        {query.isPending ? (
          <Loading />
        ) : query.isError ? (
          <Failure error={query.error} retry={query.refetch} />
        ) : (
          <div className="fields">
            <p>Primero registrá un titular para asociarlo al vehículo.</p>
            <button className="btn primary" onClick={() => open({ kind: 'newPerson', next: kind })}>
              <UserPlus size={17} />
              Nuevo titular
            </button>
          </div>
        )}
      </Dialog>
    )

  return (
    <FormDialog
      title={title}
      submitLabel={importing ? 'Importar CSV' : 'Guardar vehículo'}
      onSubmit={async (data) => {
        if (importing) {
          const file = data.get('archivo')
          if (!(file instanceof File) || !file.size || !/\.csv$/i.test(file.name)) {
            throw new Error('Seleccioná un archivo CSV con al menos una patente.')
          }
          const { cantidad } = await cars.importCsv(file, ownerId(data))
          notify(cantidad === 1 ? 'Se importó una patente.' : 'Se importaron ' + cantidad + ' patentes.')
        } else {
          const { numero } = await cars.create(carInput(data))
          notify('Vehículo ' + numero + ' registrado.')
        }
        void cache.invalidateQueries({ queryKey: ['cars'] })
        close()
      }}
    >
      <label>
        Titular
        <select name="personId" required defaultValue={personId ?? ''}>
          <option value="" disabled>
            Seleccioná un titular
          </option>
          {query.data.map((p) => (
            <option key={p.id} value={p.id}>
              {fullName(p)} · DNI {p.nationalId}
            </option>
          ))}
        </select>
      </label>
      {importing ? (
        <>
          <label>
            Archivo CSV
            <input type="file" name="archivo" accept=".csv,text/csv" required />
          </label>
          <p className="hint">
            Usá UTF-8 y una patente por fila. El encabezado «patente» es opcional. Todas las patentes se
            asignarán al mismo titular.
          </p>
        </>
      ) : (
        <>
          <PlateField />
          <label>
            Descripción (opcional)
            <input name="description" maxLength={255} placeholder="Ej. Sedán blanco" />
          </label>
        </>
      )}
    </FormDialog>
  )
}

export function VehicleChange({ kind, car }: { kind: 'edit' | 'delete'; car: PlateDetail }) {
  const { close, notify } = usePanel()
  const cache = useQueryClient()
  const deleting = kind === 'delete'
  return (
    <FormDialog
      title={deleting ? 'Dar de baja el vehículo' : 'Editar patente'}
      submitLabel={deleting ? 'Confirmar baja' : 'Guardar cambios'}
      danger={deleting}
      onSubmit={async (data) => {
        if (deleting) {
          await cars.delete(car.id)
          notify('Se dio de baja el vehículo ' + car.numero + '.')
        } else {
          const { numero } = await cars.update(car.id, { numero: field(data, 'numero') })
          notify('Patente actualizada a ' + numero + '.')
        }
        void cache.invalidateQueries({ queryKey: ['cars'] })
        close()
      }}
    >
      {deleting ? (
        <p>
          Se eliminará la patente <strong>{car.numero}</strong> del registro. Esta acción es permanente.
        </p>
      ) : (
        <PlateField number={car.numero} />
      )}
    </FormDialog>
  )
}

export function VehicleDetail({ id }: { id: number }) {
  const { open } = usePanel()
  const query = useCar(id)
  const car = query.data
  return (
    <Dialog title="Detalle del vehículo">
      {query.isPending ? (
        <Loading />
      ) : query.isError ? (
        <Failure error={query.error} retry={query.refetch} />
      ) : (
        car && (
          <>
            <dl>
              <dt>Patente</dt>
              <dd>
                <span className="plate">{car.numero}</span>
              </dd>
              <dt>Fecha de alta</dt>
              <dd>
                <Timestamp value={car.createdAt} />
              </dd>
              <dt>Última modificación</dt>
              <dd>
                <Timestamp value={car.updatedAt} />
              </dd>
            </dl>
            <div className="footer actions">
              <button className="btn red" onClick={() => open({ kind: 'delete', car })}>
                <Trash2 size={16} />
                Dar de baja
              </button>
              <button className="btn primary" onClick={() => open({ kind: 'edit', car })}>
                <Pencil size={16} />
                Editar patente
              </button>
            </div>
          </>
        )
      )}
    </Dialog>
  )
}
