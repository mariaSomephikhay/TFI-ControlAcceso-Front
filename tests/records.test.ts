import { expect, it } from 'vitest'
import { latestFirst, monthCount, searchText } from '../src/utils/records'
import { errorMessage } from '../src/services/errors'

const rows = ['2026-11-30T23:59:00', '2026-12-01T00:00:00', '2026-12-01T00:00:00'].map(
  (createdAt, id) => ({ createdAt, updatedAt: createdAt, id, numero: 'A' + id }),
)

it('ordena sin modificar la lista original y desempata por ID', () => {
  expect(latestFirst(rows).map((x) => x.id)).toEqual([2, 1, 0])
  expect(rows[0]?.id).toBe(0)
})

it('cuenta las altas del mes respetando LocalDateTime de Java', () => {
  expect(monthCount(rows, new Date(2026, 11, 15))).toBe(2)
  expect(monthCount(rows, new Date(2025, 11, 15))).toBe(0)
})

it('permite buscar sin tildes ni distinción de mayúsculas', () => {
  expect(searchText(' María Pérez ')).toBe('maria perez')
})

it('interpreta el conflicto sin cuerpo de /people y omite errores internos', () => {
  const error = { isAxiosError: true, config: { url: '/people' }, response: { status: 409 } }
  expect(errorMessage(error)).toContain('documento')
  expect(errorMessage({ ...error, response: { status: 500, data: 'SQL error' } })).not.toContain('SQL')
})
