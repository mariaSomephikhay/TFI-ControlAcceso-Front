import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useWebSession } from '../hooks/useWebSession'
import { Login } from '../pages/Login'
import { Failure, Loading } from '../components/States'
import { PanelLayout } from '../layouts/PanelLayout'
import { Dashboard } from '../pages/Dashboard'
import { Operators } from '../pages/Operators'
import { People } from '../pages/People'
import { Vehicles } from '../pages/Vehicles'

export function AppRoutes() {
  const { session, login, logout } = useWebSession()
  const location = useLocation()
  if (session.isPending) return <Loading />
  if (session.isError) return <Failure error={session.error} retry={session.refetch} />
  if (!session.data) {
    return location.pathname === '/login' ? (
      <Login login={login} />
    ) : (
      <Navigate to="/login" replace state={{ from: location.pathname }} />
    )
  }
  const from = location.state?.from
  const destination = ['/vehiculos', '/titulares', '/operadores'].includes(from) ? from : '/'
  return (
    <Routes>
      <Route path="/login" element={<Navigate replace to={destination} />} />
      <Route element={<PanelLayout session={session.data} logout={logout} />}>
        <Route index element={<Dashboard />} />
        <Route path="vehiculos" element={<Vehicles />} />
        <Route path="titulares" element={<People />} />
        <Route path="operadores" element={<Operators />} />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Route>
    </Routes>
  )
}
