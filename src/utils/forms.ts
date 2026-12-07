import type { CreateCar, CreateOperator, CreatePerson, OperatorLogin } from '../models/contracts'

export function field(data: FormData, name: string) {
  const value = data.get(name)
  if (typeof value !== 'string' || !value.trim()) throw new Error('Completá los campos obligatorios.')
  return value.trim()
}

export function ownerId(data: FormData) {
  const id = Number(field(data, 'personId'))
  if (!Number.isSafeInteger(id) || id <= 0) throw new Error('Elegí un titular válido.')
  return id
}

export function carInput(data: FormData): CreateCar {
  return {
    numero: field(data, 'numero'),
    personId: ownerId(data),
    description: String(data.get('description') || '').trim() || undefined,
  }
}

export function personInput(data: FormData): CreatePerson {
  return {
    firstName: field(data, 'firstName'),
    lastName: field(data, 'lastName'),
    nationalId: field(data, 'nationalId'),
    email: String(data.get('email') || '').trim() || null,
  }
}

export function loginInput(data: FormData): OperatorLogin {
  const password = data.get('password')
  if (typeof password !== 'string' || !password.trim()) throw new Error('Ingresá la contraseña.')
  return { cardUid: field(data, 'cardUid'), password }
}

export function operatorInput(data: FormData): CreateOperator {
  return { username: field(data, 'username'), ...loginInput(data) }
}
