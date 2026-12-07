import type { AxiosInstance } from 'axios'
import type { CreatePerson, PersonDetails } from '../../models/contracts'
import type { IPersonService } from '../interfaces/IPersonService'

export class PersonServiceImpl implements IPersonService {
  constructor(private readonly http: AxiosInstance) {}

  async findAll() {
    return (await this.http.get<PersonDetails[]>('/people')).data
  }

  async findById(id: number) {
    return (await this.http.get<PersonDetails>('/people/' + id)).data
  }

  async create(request: CreatePerson) {
    return (await this.http.post<PersonDetails>('/people', request)).data
  }
}
