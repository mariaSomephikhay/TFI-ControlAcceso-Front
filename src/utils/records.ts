import type { PersonDetails, PlateDetail } from '../models/contracts'

export const fullName = (p: PersonDetails) => p.firstName + ' ' + p.lastName

export function latestFirst(rows: PlateDetail[]) {
  return [...rows].sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id - a.id)
}

// LocalDateTime no incluye huso horario. Se conserva el día informado por Java.
export function monthCount(rows: PlateDetail[], today: Date) {
  const month = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0')
  return rows.filter((row) => row.createdAt.startsWith(month + '-')).length
}

export function searchText(value: string) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
}

export function calendarLabel(today: Date) {
  const date = today.toLocaleDateString('es-AR', { dateStyle: 'full' })
  return date.charAt(0).toUpperCase() + date.slice(1)
}
