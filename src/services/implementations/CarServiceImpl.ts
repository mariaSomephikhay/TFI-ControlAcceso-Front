import type { AxiosInstance } from 'axios'
import type {
  CreateCar,
  LicensePlateDTO,
  LicensePlateImportDTO,
  PlateDetail,
} from '../../models/contracts'
import type { ICarService } from '../interfaces/ICarService'

export class CarServiceImpl implements ICarService {
  constructor(private readonly http: AxiosInstance) {}

  async findAll() {
    return (await this.http.get<PlateDetail[]>('/car-plates')).data
  }

  async findById(id: number) {
    return (await this.http.get<PlateDetail>('/car-plates/' + id)).data
  }

  async create(request: CreateCar) {
    return (await this.http.post<LicensePlateDTO>('/car-plates', request)).data
  }

  async update(id: number, request: LicensePlateDTO) {
    return (await this.http.put<PlateDetail>('/car-plates/' + id, request)).data
  }

  async delete(id: number) {
    await this.http.delete('/car-plates/' + id)
  }

  async importCsv(file: File, personId: number) {
    const body = new FormData()
    body.append('archivo', file)
    body.append('personId', String(personId))
    return (await this.http.post<LicensePlateImportDTO>('/car-plates/import', body)).data
  }
}
