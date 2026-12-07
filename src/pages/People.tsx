import { ChevronRight, UserPlus } from 'lucide-react'
import { Directory } from '../components/Directory'
import { usePanel } from '../hooks/usePanel'
import { usePeople } from '../hooks/useRecords'
import { fullName } from '../utils/records'

export function People() {
  const { open } = usePanel()
  const query = usePeople()
  return (
    <>
      <div className="page-heading">
        <div>
          <h2>Titulares</h2>
          <p>Personas responsables de uno o más vehículos.</p>
        </div>
        <button className="btn primary" onClick={() => open({ kind: 'newPerson' })}>
          <UserPlus size={18} />
          Nuevo titular
        </button>
      </div>
      <Directory
        label="Directorio de titulares"
        query={query}
        hint="Buscar por nombre, DNI o correo"
        searchable={(p) => [fullName(p), p.nationalId, p.email].join(' ')}
      >
        {(rows) => (
          <table className="people" aria-label="Titulares">
            <thead>
              <tr>
                <th>Nombre y apellido</th>
                <th>DNI</th>
                <th className="optional">Correo electrónico</th>
                <th className="end">Detalle</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id}>
                  <td>
                    <button className="name" onClick={() => open({ kind: 'person', id: p.id })}>
                      {fullName(p)}
                    </button>
                  </td>
                  <td>{p.nationalId}</td>
                  <td className="optional">{p.email || '—'}</td>
                  <td className="end">
                    <button
                      className="icon-btn"
                      aria-label={'Ver ' + fullName(p)}
                      onClick={() => open({ kind: 'person', id: p.id })}
                    >
                      <ChevronRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Directory>
    </>
  )
}
