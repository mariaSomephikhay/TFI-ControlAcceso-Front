import type { CreateOperator, OperatorLogin } from '../../models/contracts'

export interface IOperatorService {
  create(request: CreateOperator): Promise<string>
  login(request: OperatorLogin): Promise<string>
}
