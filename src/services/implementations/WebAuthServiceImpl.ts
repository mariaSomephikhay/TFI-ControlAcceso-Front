import { isAxiosError, type AxiosInstance } from 'axios'
import type { PinChange, WebLogin, WebSession } from '../../models/contracts'
import type { IWebAuthService } from '../interfaces/IWebAuthService'

export class WebAuthServiceImpl implements IWebAuthService {
  constructor(private readonly http: AxiosInstance) {}

  async login({ username, password }: WebLogin) {
    await this.http.post('/auth/login', new URLSearchParams({ username, password }))
  }

  async session() {
    try {
      const { data } = await this.http.get<WebSession>('/auth/session')
      if (!data?.username || typeof data.pinConfigured !== 'boolean')
        throw new Error('Sesión web inválida.')
      return data
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 401) return null
      throw error
    }
  }

  async logout() {
    await this.http.post('/auth/logout')
  }

  async changePin({ password, pinCard }: PinChange) {
    await this.http.post('/auth/pin', { password, pinCard })
  }
}
