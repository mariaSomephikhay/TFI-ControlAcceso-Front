import { ArrowRight, CalendarPlus, CarFront, Plus, UserPlus, Users, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CarTable } from '../components/CarTable'
import { Empty, Failure, Loading } from '../components/States'
import { usePanel } from '../hooks/usePanel'
import { useCars, usePeople } from '../hooks/useRecords'
import { monthCount } from '../utils/records'
import '../styles/dashboard.css'

type MetricProps = { icon: LucideIcon; tone: string; label: string; count?: number }

function Metric({ icon: Icon, tone, label, count }: MetricProps) {
  return (
    <div className="stat">
      <span className={'tile ' + tone}>
        <Icon size={24} />
      </span>
      <div>
        <p>{label}</p>
        <strong>{count?.toLocaleString('es-AR') ?? '—'}</strong>
      </div>
    </div>
  )
}

export function Dashboard() {
  const { open } = usePanel()
  const cars = useCars()
  const people = usePeople()
  return (
    <>
      <section className="hero">
        <img src="/parking.svg" alt="" />
        <div>
          <h2>Control de acceso</h2>
          <p>Gestioná los vehículos y titulares del estacionamiento.</p>
          <div className="actions">
            <button className="btn primary" onClick={() => open({ kind: 'newCar' })}>
              <Plus size={19} />
              Nuevo vehículo
            </button>
            <button className="btn secondary" onClick={() => open({ kind: 'newPerson' })}>
              <UserPlus size={18} />
              Nuevo titular
            </button>
          </div>
        </div>
      </section>
      <section className="stats" aria-label="Resumen de registros">
        <Metric
          tone="mint"
          icon={CarFront}
          label="Vehículos registrados"
          count={cars.isSuccess ? cars.data.length : undefined}
        />
        <Metric
          tone="violet"
          icon={Users}
          label="Titulares"
          count={people.isSuccess ? people.data.length : undefined}
        />
        <Metric
          tone="apricot"
          icon={CalendarPlus}
          label="Altas de vehículos este mes"
          count={cars.isSuccess ? monthCount(cars.data, new Date()) : undefined}
        />
      </section>
      {people.isError && !cars.isError && (
        <div className="error" role="alert">
          No se pudieron consultar los titulares.{' '}
          <button className="link" onClick={() => people.refetch()}>
            Reintentar
          </button>
        </div>
      )}
      <section className="panel">
        <div className="section-head">
          <h2>Últimos vehículos registrados</h2>
          <Link to="/vehiculos" className="link">
            Ver todos <ArrowRight size={16} />
          </Link>
        </div>
        {cars.isPending ? (
          <Loading />
        ) : cars.isError ? (
          <Failure
            error={cars.error}
            retry={() => {
              cars.refetch()
              people.refetch()
            }}
          />
        ) : cars.data.length ? (
          <CarTable rows={cars.data.slice(0, 5)} />
        ) : (
          <Empty>Los vehículos aparecerán acá cuando registres el primero.</Empty>
        )}
      </section>
    </>
  )
}
