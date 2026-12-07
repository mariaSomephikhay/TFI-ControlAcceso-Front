import { IdCard, ScanLine } from 'lucide-react'
import { usePanel } from '../hooks/usePanel'

export function Operators() {
  const { open } = usePanel()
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
          <p>Registrá un usuario y asignale una tarjeta única para identificarlo en el lector.</p>
          <button className="btn primary" onClick={() => open({ kind: 'operator' })}>
            Nuevo operador
          </button>
        </section>
        <section className="panel action-card">
          <span className="tile violet">
            <ScanLine />
          </span>
          <h2>Validación de credenciales</h2>
          <p>Comprobá el UID de la tarjeta y la contraseña del operador con el servidor.</p>
          <button className="btn" onClick={() => open({ kind: 'login' })}>
            Validar credenciales
          </button>
        </section>
      </div>
    </>
  )
}
