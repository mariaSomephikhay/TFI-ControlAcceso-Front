import axios from 'axios'
import type { IWebAuthService } from './interfaces/IWebAuthService'
import { WebAuthServiceImpl } from './implementations/WebAuthServiceImpl'
import type { ICarService } from './interfaces/ICarService'
import type { IOperatorService } from './interfaces/IOperatorService'
import type { IPersonService } from './interfaces/IPersonService'
import { CarServiceImpl } from './implementations/CarServiceImpl'
import { OperatorServiceImpl } from './implementations/OperatorServiceImpl'
import { PersonServiceImpl } from './implementations/PersonServiceImpl'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
})

http.interceptors.request.use(async (config) => {
  if (
    ['post', 'put', 'patch', 'delete'].includes(config.method || '') &&
    config.url !== '/users/login'
  ) {
    const { data } = await http.get<{ token: string }>('/auth/csrf')
    config.headers.set('X-CSRF-TOKEN', data.token)
  }
  return config
})

export const sessionExpired = 'access:session-expired'

http.interceptors.response.use(
  (response) => {
    if (String(response.headers['content-type']).includes('text/html')) {
      throw new Error('La dirección configurada para la API devolvió una página web.')
    }
    return response
  },
  (error: unknown) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      !['/auth/login', '/users/login', '/auth/session'].includes(error.config?.url || '')
    ) {
      window.dispatchEvent(new Event(sessionExpired))
    }
    return Promise.reject(error)
  },
)

export const cars: ICarService = new CarServiceImpl(http)
export const people: IPersonService = new PersonServiceImpl(http)
export const operators: IOperatorService = new OperatorServiceImpl(http)
export const webAuth: IWebAuthService = new WebAuthServiceImpl(http)
