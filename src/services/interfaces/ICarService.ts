import type {
  CreateCar,
  LicensePlateDTO,
  LicensePlateImportDTO,
  PlateDetail,
} from '../../models/contracts'

export interface ICarService {
  findAll(): Promise<PlateDetail[]>
  findById(id: number): Promise<PlateDetail>
  create(request: CreateCar): Promise<LicensePlateDTO>
  update(id: number, request: LicensePlateDTO): Promise<PlateDetail>
  delete(id: number): Promise<void>
  importCsv(file: File, personId: number): Promise<LicensePlateImportDTO>
}
