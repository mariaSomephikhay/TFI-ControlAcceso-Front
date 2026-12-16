import { isAxiosError } from 'axios'

export function errorMessage(error: unknown): string {
  if (!isAxiosError(error)) {
    return error instanceof Error ? error.message : 'No se pudo completar la operación.'
  }
  const status = error.response?.status
  const body = error.response?.data
  const path = error.config?.url
  if (!status || status >= 500) {
    return 'No se pudo completar la solicitud. Verificá la conexión con la API.'
  }
  if (status === 409 && path === '/people') return 'Ya existe un titular con ese documento.'
  if (status === 409 && path === '/users/new') return 'El usuario o la tarjeta ya están registrados.'
  if (status === 401 && path === '/auth/login') return 'Usuario o contraseña incorrectos.'
  if (status === 403 && path === '/auth/pin') return 'Verificá tu contraseña web y volvé a intentar.'
  if (status === 403) return 'La sesión cambió. Actualizá la página e intentá nuevamente.'
  if (status === 401) {
    return typeof body === 'string' && /bloquead/i.test(body)
      ? 'El operador está bloqueado.'
      : 'No se pudieron validar la tarjeta y el PIN.'
  }
  if (status === 413) return 'El archivo CSV supera el tamaño permitido.'
  if (path?.startsWith('/car-plates') && typeof body === 'string' && body && !body.includes('<')) {
    return body
  }
  if (status === 404) return 'No se encontró el registro solicitado.'
  return 'Verificá los datos ingresados e intentá nuevamente.'
}
