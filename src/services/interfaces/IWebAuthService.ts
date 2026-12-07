import type { PinChange, WebLogin, WebSession } from '../../models/contracts'

export interface IWebAuthService {
  login(credentials: WebLogin): Promise<void>
  session(): Promise<WebSession | null>
  logout(): Promise<void>
  changePin(request: PinChange): Promise<void>
}
