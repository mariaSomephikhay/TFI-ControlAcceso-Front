import { createContext, useContext } from 'react'
import type { PlateDetail } from '../models/contracts'

export type VehicleAction = { kind: 'newCar' | 'import'; personId?: number }
export type PanelAction =
  | VehicleAction
  | { kind: 'newPerson'; next?: VehicleAction['kind'] }
  | { kind: 'person' | 'car'; id: number }
  | { kind: 'edit' | 'delete'; car: PlateDetail }
  | { kind: 'operator' | 'cardLogin' | 'pin' | 'help' }

interface IPanel {
  open: (action: PanelAction) => void
  close: () => void
  notify: (message: string) => void
}

export const PanelContext = createContext<IPanel | null>(null)

export function usePanel() {
  const panel = useContext(PanelContext)
  if (!panel) throw new Error('Falta el contexto del panel.')
  return panel
}
