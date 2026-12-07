import { useEffect, useState } from 'react'
import { ArrowRight, Eye, EyeOff, LockKeyhole, UserRound } from 'lucide-react'
import type { WebLogin } from '../models/contracts'
import { errorMessage } from '../services/errors'
import { webLoginInput } from '../utils/forms'
import '../styles/auth.css'

export function Login({ login }: { login: (credentials: WebLogin) => Promise<void> }) {
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    document.title = 'Iniciar sesión · Acceso'
  }, [])

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-art" aria-hidden="true">
          <div className="auth-brand">
            <img width="38" src="/brand.svg" alt="" />
            Acceso
          </div>
          <h2>
            Control de
            <br />
            estacionamiento
          </h2>
          <img className="scene" src="/parking.svg" alt="" />
        </div>
        <div className="auth-body">
          <div className="auth-brand">
            <img width="34" src="/brand.svg" alt="" />
            Acceso
          </div>
          <h1>Iniciar sesión</h1>
          <p>Ingresá con tu cuenta de operador.</p>
          <form
            className="auth-form"
            aria-busy={busy}
            onSubmit={async (event) => {
              event.preventDefault()
              if (busy) return
              setBusy(true)
              setError('')
              try {
                await login(webLoginInput(new FormData(event.currentTarget)))
              } catch (reason) {
                setError(errorMessage(reason))
              } finally {
                setBusy(false)
              }
            }}
          >
            <label htmlFor="username">
              Usuario
              <span className="auth-input">
                <UserRound size={18} />
                <input
                  id="username"
                  name="username"
                  placeholder="Tu usuario"
                  autoComplete="username"
                  autoCapitalize="none"
                  maxLength={100}
                  required
                />
              </span>
            </label>
            <label htmlFor="password">
              Contraseña
              <span className="auth-input">
                <LockKeyhole size={18} />
                <input
                  id="password"
                  name="password"
                  type={visible ? 'text' : 'password'}
                  placeholder="Tu contraseña"
                  autoComplete="current-password"
                  maxLength={255}
                  required
                />
                <button
                  className="icon-btn"
                  type="button"
                  aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  onClick={() => setVisible(!visible)}
                >
                  {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" disabled={busy} className="btn primary">
              {busy ? 'Ingresando…' : 'Ingresar'} <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
