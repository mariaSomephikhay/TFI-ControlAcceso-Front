// Los nombres de estas propiedades son los que serializa Spring, incluidos numero y cantidad.
export type LicensePlateDTO = { numero: string }
export type LicensePlateImportDTO = { cantidad: number }
export type CreateCar = LicensePlateDTO & { personId: number; description?: string }
export type PlateDetail = LicensePlateDTO & {
  id: number
  createdAt: string
  updatedAt: string
}

export type CreatePerson = {
  firstName: string
  lastName: string
  nationalId: string
  email?: string | null
}
export type PersonDetails = CreatePerson & { id: number }

export type WebLogin = { username: string; password: string }
export type WebSession = { username: string; pinConfigured: boolean }
export type PinChange = { password: string; pinCard: string }
export type CardLogin = { cardUid: string; pinCard: string }
export type CreateOperator = WebLogin & CardLogin
