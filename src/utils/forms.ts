import type {
  CreateCar,
  CreateOperator,
  CreatePerson,
  CardLogin,
  WebLogin,
  PinChange,
} from '../models/contracts'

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

function passwordField(data: FormData) {
  const password = data.get('password')
  if (typeof password !== 'string' || !password.trim()) throw new Error('Ingresá la contraseña.')
  return password
}

export function webLoginInput(data: FormData): WebLogin {
  return { username: field(data, 'username'), password: passwordField(data) }
}

function pinField(data: FormData) {
  const pin = field(data, 'pinCard')
  if (!/^[0-9]{1,12}$/.test(pin)) throw new Error('El PIN debe tener entre 1 y 12 dígitos.')
  return pin
}

export function cardLoginInput(data: FormData): CardLogin {
  return { cardUid: field(data, 'cardUid'), pinCard: pinField(data) }
}

export function pinInput(data: FormData): PinChange {
  const password = passwordField(data)
  const pinCard = pinField(data)
  if (pinCard === password) throw new Error('El PIN debe ser distinto de la contraseña web.')
  if (data.has('confirmation') && data.get('confirmation') !== pinCard)
    throw new Error('Los PIN no coinciden.')
  return { password, pinCard }
}

export function operatorInput(data: FormData): CreateOperator {
  return { username: field(data, 'username'), cardUid: field(data, 'cardUid'), ...pinInput(data) }
}
