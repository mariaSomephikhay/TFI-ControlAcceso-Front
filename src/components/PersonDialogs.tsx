import { useQueryClient } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { usePanel, type VehicleAction } from '../hooks/usePanel'
import { usePerson } from '../hooks/useRecords'
import { people } from '../services'
import { personInput } from '../utils/forms'
import { fullName } from '../utils/records'
import { Dialog, FormDialog } from './Dialog'
import { Failure, Loading } from './States'

export function NewPerson({ next }: { next?: VehicleAction['kind'] }) {
  const cache = useQueryClient()
  const { open, close, notify } = usePanel()
  return (
    <FormDialog
      title="Nuevo titular"
      submitLabel="Guardar titular"
      onSubmit={async (data) => {
        const person = await people.create(personInput(data))
        await cache.invalidateQueries({ queryKey: ['people'] })
        notify('Se registró a ' + fullName(person) + '.')
        if (next) open({ kind: next, personId: person.id })
        else close()
      }}
    >
      <label>
        Nombre
        <input name="firstName" required maxLength={100} autoComplete="given-name" />
      </label>
      <label>
        Apellido
        <input name="lastName" required maxLength={100} autoComplete="family-name" />
      </label>
      <label>
        DNI
        <input name="nationalId" required maxLength={20} />
      </label>
      <label>
        Correo electrónico (opcional)
        <input name="email" type="email" maxLength={254} autoComplete="email" />
      </label>
    </FormDialog>
  )
}

export function PersonDetail({ id }: { id: number }) {
  const { open } = usePanel()
  const query = usePerson(id)
  const person = query.data
  return (
    <Dialog title="Detalle del titular">
      {query.isPending ? (
        <Loading />
      ) : query.isError ? (
        <Failure error={query.error} retry={query.refetch} />
      ) : (
        person && (
          <>
            <dl>
              <dt>Nombre y apellido</dt>
              <dd>{fullName(person)}</dd>
              <dt>DNI</dt>
              <dd>{person.nationalId}</dd>
              <dt>Correo electrónico</dt>
              <dd>{person.email || 'Sin especificar'}</dd>
            </dl>
            <div className="footer actions">
              <button className="btn primary" onClick={() => open({ kind: 'newCar', personId: id })}>
                <Plus size={17} />
                Nuevo vehículo
              </button>
            </div>
          </>
        )
      )}
    </Dialog>
  )
}
