import type { ReactNode } from 'react'
import { Inbox, LoaderCircle, RefreshCw, Unplug } from 'lucide-react'
import { errorMessage } from '../services/errors'

export function Empty({ children }: { children: ReactNode }) {
  return (
    <div className="state">
      <Inbox size={28} />
      {children}
    </div>
  )
}

export function Loading() {
  return (
    <div className="state" role="status">
      <LoaderCircle className="spin" />
      Cargando registros…
    </div>
  )
}

export function Failure({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="state" role="alert">
      <Unplug size={28} />
      {errorMessage(error)}
      <button className="link" type="button" onClick={retry}>
        <RefreshCw size={15} />
        Reintentar
      </button>
    </div>
  )
}
