import type { CreateOperator, CardLogin } from '../../models/contracts'

export interface IOperatorService {
  create(request: CreateOperator): Promise<string>
  login(request: CardLogin): Promise<string>
}
