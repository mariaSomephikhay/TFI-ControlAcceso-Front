import type { AxiosInstance } from 'axios'
import type { CreateOperator, CardLogin } from '../../models/contracts'
import type { IOperatorService } from '../interfaces/IOperatorService'

export class OperatorServiceImpl implements IOperatorService {
  constructor(private readonly http: AxiosInstance) {}

  async create(request: CreateOperator) {
    return (await this.http.post<string>('/users/new', request)).data
  }

  async login({ cardUid, pinCard }: CardLogin) {
    return (await this.http.post<string>('/users/login', { cardUid, pinCard })).data
  }
}
