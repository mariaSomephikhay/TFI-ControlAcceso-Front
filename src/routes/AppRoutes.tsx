import { Navigate, Route, Routes } from 'react-router-dom'
import { PanelLayout } from '../layouts/PanelLayout'
import { Dashboard } from '../pages/Dashboard'
import { Operators } from '../pages/Operators'
import { People } from '../pages/People'
import { Vehicles } from '../pages/Vehicles'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PanelLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="vehiculos" element={<Vehicles />} />
        <Route path="titulares" element={<People />} />
        <Route path="operadores" element={<Operators />} />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Route>
    </Routes>
  )
}
