import type { CreatePerson, PersonDetails } from '../../models/contracts'

export interface IPersonService {
  findAll(): Promise<PersonDetails[]>
  findById(id: number): Promise<PersonDetails>
  create(request: CreatePerson): Promise<PersonDetails>
}
