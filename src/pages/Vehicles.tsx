import { Plus, Upload } from 'lucide-react'
import { CarTable } from '../components/CarTable'
import { Directory } from '../components/Directory'
import { usePanel } from '../hooks/usePanel'
import { useCars } from '../hooks/useRecords'

export function Vehicles() {
  const { open } = usePanel()
  const query = useCars()
  return (
    <>
      <div className="page-heading">
        <div>
          <h2>Vehículos</h2>
          <p>Consultá las patentes registradas o incorporá nuevos vehículos.</p>
        </div>
        <div className="actions">
          <button className="btn" onClick={() => open({ kind: 'import' })}>
            <Upload size={17} />
            Importar CSV
          </button>
          <button className="btn primary" onClick={() => open({ kind: 'newCar' })}>
            <Plus size={18} />
            Nuevo vehículo
          </button>
        </div>
      </div>
      <Directory
        label="Registro de vehículos"
        query={query}
        hint="Buscar por patente"
        searchable={(car) => car.numero}
      >
        {(rows) => <CarTable rows={rows} />}
      </Directory>
    </>
  )
}
