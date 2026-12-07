import axios from 'axios'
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

http.interceptors.response.use((response) => {
  if (String(response.headers['content-type']).includes('text/html')) {
    throw new Error('La dirección configurada para la API devolvió una página web.')
  }
  return response
})

export const cars: ICarService = new CarServiceImpl(http)
export const people: IPersonService = new PersonServiceImpl(http)
export const operators: IOperatorService = new OperatorServiceImpl(http)
