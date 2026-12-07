import { ChevronRight, Pencil } from 'lucide-react'
import type { PlateDetail } from '../models/contracts'
import { usePanel } from '../hooks/usePanel'

export function Timestamp({ value }: { value: string }) {
  const day = value.slice(0, 10).split('-').reverse().join('/')
  return (
    <>
      {day} <time dateTime={value}>{value.slice(11, 16)}</time>
    </>
  )
}

export function CarTable({ rows }: { rows: PlateDetail[] }) {
  const { open } = usePanel()
  return (
    <table aria-label="Vehículos registrados">
      <thead>
        <tr>
          <th>Patente</th>
          <th>Fecha de alta</th>
          <th className="optional">Última modificación</th>
          <th className="end">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((car) => (
          <tr key={car.id}>
            <td>
              <button className="plate" onClick={() => open({ kind: 'car', id: car.id })}>
                {car.numero}
              </button>
            </td>
            <td>
              <Timestamp value={car.createdAt} />
            </td>
            <td className="optional">
              <Timestamp value={car.updatedAt} />
            </td>
            <td className="end">
              <button
                className="icon-btn"
                aria-label={'Editar ' + car.numero}
                title="Editar patente"
                onClick={() => open({ kind: 'edit', car })}
              >
                <Pencil size={16} />
              </button>
              <button
                className="icon-btn"
                aria-label={'Ver ' + car.numero}
                title="Ver detalle"
                onClick={() => open({ kind: 'car', id: car.id })}
              >
                <ChevronRight size={18} />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
