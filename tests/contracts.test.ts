import axios, { type InternalAxiosRequestConfig } from 'axios'
import { describe, expect, it } from 'vitest'
import { CarServiceImpl } from '../src/services/implementations/CarServiceImpl'
import { PersonServiceImpl } from '../src/services/implementations/PersonServiceImpl'
import { OperatorServiceImpl } from '../src/services/implementations/OperatorServiceImpl'
import {
  carInput,
  cardLoginInput,
  operatorInput,
  personInput,
  webLoginInput,
  pinInput,
} from '../src/utils/forms'
import { WebAuthServiceImpl } from '../src/services/implementations/WebAuthServiceImpl'

function transport() {
  const requests: InternalAxiosRequestConfig[] = []
  const client = axios.create({
    adapter: async (config) => {
      requests.push(config)
      return { data: { cantidad: 2 }, status: 200, statusText: 'OK', headers: {}, config }
    },
  })
  return { client, requests }
}

function form(entries: Record<string, string>) {
  const data = new FormData()
  for (const [name, value] of Object.entries(entries)) data.append(name, value)
  return data
}

describe('Contratos de Java', () => {
  it('usa el titular numérico al crear y solo numero al modificar', async () => {
    const { client, requests } = transport()
    const cars = new CarServiceImpl(client)
    await cars.findAll()
    await cars.findById(9)
    await cars.create(carInput(form({ numero: ' AB123 ', personId: '4', description: 'Auto' })))
    await cars.update(9, { numero: 'CD321' })
    await cars.delete(9)
    expect(requests.map((r) => [r.method, r.url])).toEqual([
      ['get', '/car-plates'],
      ['get', '/car-plates/9'],
      ['post', '/car-plates'],
      ['put', '/car-plates/9'],
      ['delete', '/car-plates/9'],
    ])
    expect(JSON.parse(requests[2]!.data)).toEqual({ numero: 'AB123', personId: 4, description: 'Auto' })
    expect(JSON.parse(requests[3]!.data)).toEqual({ numero: 'CD321' })
  })

  it('envía el archivo y personId como multipart', async () => {
    const { client, requests } = transport()
    const csv = new File(['patente\nAB12\nAB13'], 'autos.csv', { type: 'text/csv' })
    const result = await new CarServiceImpl(client).importCsv(csv, 7)
    const request = requests[0]!
    expect(request.url).toBe('/car-plates/import')
    expect(request.method).toBe('post')
    expect(request.data).toBeInstanceOf(FormData)
    expect(request.data.get('archivo').name).toBe('autos.csv')
    expect(request.data.get('personId')).toBe('7')
    expect(result.cantidad).toBe(2)
  })

  it('conserva el documento textual y admite un correo opcional', async () => {
    const { client, requests } = transport()
    const people = new PersonServiceImpl(client)
    const data = form({ firstName: 'Ana', lastName: 'Paz', nationalId: '001234', email: '' })
    await people.create(personInput(data))
    await people.findAll()
    await people.findById(8)
    expect(requests.map((r) => [r.method, r.url])).toEqual([
      ['post', '/people'],
      ['get', '/people'],
      ['get', '/people/8'],
    ])
    expect(JSON.parse(requests[0]!.data)).toEqual({
      firstName: 'Ana',
      lastName: 'Paz',
      nationalId: '001234',
      email: null,
    })
  })

  it('no convierte a número el PIN ni el UID y excluye username del login', async () => {
    const { client, requests } = transport()
    const users = new OperatorServiceImpl(client)
    const data = form({ username: 'operador', cardUid: '0012', password: 'clave web', pinCard: '0001' })
    await users.create(operatorInput(data))
    await users.login(cardLoginInput(data))
    expect(requests.map((r) => [r.method, r.url])).toEqual([
      ['post', '/users/new'],
      ['post', '/users/login'],
    ])
    expect(JSON.parse(requests[0]!.data)).toEqual({
      username: 'operador',
      cardUid: '0012',
      password: 'clave web',
      pinCard: '0001',
    })
    expect(JSON.parse(requests[1]!.data)).toEqual({ cardUid: '0012', pinCard: '0001' })
  })

  it('exige titular y valores obligatorios no vacíos', () => {
    expect(() => carInput(form({ numero: 'AB', personId: '0' }))).toThrow()
    expect(() => cardLoginInput(form({ cardUid: 'ABC', pinCard: ' ' }))).toThrow()
    expect(() => personInput(form({ firstName: ' ', lastName: 'Paz' }))).toThrow()
  })
  it('el login web usa solamente usuario y contraseña, sin tarjeta ni PIN', async () => {
    const { client, requests } = transport()
    const api = new WebAuthServiceImpl(client)
    const data = form({
      username: 'operador',
      password: ' clave + 1 ',
      cardUid: '0007',
      pinCard: '0012',
    })
    await api.login(webLoginInput(data))
    await api.changePin(pinInput(data))
    await api.logout()
    expect(requests.map((r) => [r.method, r.url])).toEqual([
      ['post', '/auth/login'],
      ['post', '/auth/pin'],
      ['post', '/auth/logout'],
    ])
    expect(Object.fromEntries(new URLSearchParams(requests[0]!.data))).toEqual({
      username: 'operador',
      password: ' clave + 1 ',
    })
    expect(JSON.parse(requests[1]!.data)).toEqual({ password: ' clave + 1 ', pinCard: '0012' })
  })
  it('rechaza PIN reutilizado, inválido o mal confirmado', () => {
    expect(() => pinInput(form({ password: '0012', pinCard: '0012' }))).toThrow()
    expect(() => pinInput(form({ password: 'clave', pinCard: '12AA' }))).toThrow()
    expect(() => pinInput(form({ password: 'clave', pinCard: '0012', confirmation: '12' }))).toThrow()
    expect(() => webLoginInput(form({ cardUid: '0012', password: '0001' }))).toThrow()
  })
})
