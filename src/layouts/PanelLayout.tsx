import { useEffect, useState } from 'react'
import {
  CalendarDays,
  CarFront,
  CircleCheck,
  CircleHelp,
  CircleUserRound,
  IdCard,
  LayoutDashboard,
  PanelLeft,
  Users,
  X,
} from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { PanelDialogs } from '../components/PanelDialogs'
import { PanelContext, type PanelAction } from '../hooks/usePanel'
import { useCars } from '../hooks/useRecords'
import { calendarLabel } from '../utils/records'

const menu = [
  { to: '/', label: 'Panel general', icon: LayoutDashboard },
  { to: '/vehiculos', label: 'Vehículos', icon: CarFront },
  { to: '/titulares', label: 'Titulares', icon: Users },
  { to: '/operadores', label: 'Operadores', icon: IdCard },
]

export function PanelLayout() {
  const { pathname } = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [action, setAction] = useState<PanelAction | null>(null)
  const [message, notify] = useState('')
  const records = useCars()
  const title = menu.find((entry) => entry.to === pathname)?.label ?? 'Panel general'

  useEffect(() => {
    document.title = title + ' · Acceso'
  }, [title])

  useEffect(() => {
    if (!message) return
    const timeout = window.setTimeout(() => notify(''), 4600)
    return () => clearTimeout(timeout)
  }, [message])

  function toggleMenu() {
    if (window.matchMedia('(max-width: 980px)').matches) setMobileOpen(!mobileOpen)
    else setCollapsed(!collapsed)
  }

  function open(next: PanelAction) {
    setMobileOpen(false)
    setAction(next)
  }

  return (
    <PanelContext.Provider value={{ open, close: () => setAction(null), notify }}>
      <div
        className={['shell', collapsed && 'collapsed', mobileOpen && 'mobile-open']
          .filter(Boolean)
          .join(' ')}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setMobileOpen(false)
        }}
      >
        {mobileOpen && (
          <button className="backdrop mobile-only" aria-label="Cerrar menú" onClick={toggleMenu} />
        )}
        <aside className="sidebar">
          <Link to="/" className="brand" onClick={() => setMobileOpen(false)}>
            <img width="36" src="/brand.svg" alt="" />
            Acceso
          </Link>
          <nav aria-label="Menú principal">
            <p className="group-title">Menú principal</p>
            {menu.map(({ to, label, icon: Icon }) => (
              <NavLink
                to={to}
                key={to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
              >
                <Icon size={20} />
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="foot">
            <button className="nav-item" onClick={() => open({ kind: 'help' })}>
              <CircleHelp size={20} />
              Guía de uso
            </button>
            <button
              className={
                'connection ' + (records.isError ? 'offline' : records.isPending ? 'loading' : '')
              }
              title="Comprobar conexión"
              onClick={() => records.refetch()}
            >
              <i />
              {records.isError
                ? 'Sin conexión a la API'
                : records.isPending
                  ? 'Conectando…'
                  : 'API conectada'}
            </button>
          </div>
        </aside>
        <div className="workspace">
          <header className="topbar">
            <button className="icon-btn" aria-label="Alternar menú" onClick={toggleMenu}>
              <PanelLeft size={20} />
            </button>
            <h1>{title}</h1>
            <span className="date">
              <CalendarDays size={17} />
              {calendarLabel(new Date())}
            </span>
            <button
              className="login"
              title="Comprobar credenciales del operador"
              onClick={() => open({ kind: 'login' })}
            >
              <CircleUserRound size={20} />
              Ingresar
            </button>
          </header>
          <main>
            <Outlet />
          </main>
        </div>
        {action && <PanelDialogs key={action.kind} action={action} />}
        {message && (
          <div role="status" className="toast">
            <CircleCheck size={20} />
            {message}
            <button aria-label="Cerrar notificación" onClick={() => notify('')}>
              <X size={17} />
            </button>
          </div>
        )}
      </div>
    </PanelContext.Provider>
  )
}
