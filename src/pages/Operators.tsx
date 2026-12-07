import { IdCard, ScanLine, KeyRound } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'
import type { WebSession } from '../models/contracts'
import { usePanel } from '../hooks/usePanel'

export function Operators() {
  const { open } = usePanel()
  const { pinConfigured } = useOutletContext<WebSession>()
  return (
    <>
      <div className="page-heading">
        <div>
          <h2>Operadores</h2>
          <p>Personal encargado de autorizar el ingreso y la salida del estacionamiento.</p>
        </div>
      </div>
      <div className="operator-grid">
        <section className="panel action-card">
          <span className="tile mint">
            <IdCard />
          </span>
          <h2>Alta de operador</h2>
          <p>Creá su cuenta web y asignale una tarjeta con un PIN independiente.</p>
          <button className="btn primary" onClick={() => open({ kind: 'operator' })}>
            Nuevo operador
          </button>
        </section>
        <section className="panel action-card">
          <span className="tile violet">
            <ScanLine />
          </span>
          <h2>Validar tarjeta</h2>
          <p>Probá el UID y el PIN que usa el lector. Esta comprobación no inicia una sesión web.</p>
          <button className="btn" onClick={() => open({ kind: 'cardLogin' })}>
            Validar tarjeta
          </button>
        </section>
        <section className="panel action-card">
          <span className="tile apricot">
            <KeyRound />
          </span>
          <h2>Mi tarjeta</h2>
          <p>Configurá el PIN de tu tarjeta con tu contraseña web actual.</p>
          <button className="btn" onClick={() => open({ kind: 'pin' })}>
            {pinConfigured ? 'Cambiar PIN' : 'Definir PIN'}
          </button>
        </section>
      </div>
    </>
  )
}
