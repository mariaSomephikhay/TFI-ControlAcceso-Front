import { useEffect, useRef, useState, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { usePanel } from '../hooks/usePanel'
import { errorMessage } from '../services/errors'

type DialogProps = { title: string; children: ReactNode; busy?: boolean }

export function Dialog({ title, children, busy = false }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const { close } = usePanel()
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    dialog.querySelector<HTMLElement>('input,select')?.focus()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        if (!busy) close()
      }}
    >
      <div className="section-head">
        <h2 id="dialog-title">{title}</h2>
        <button className="icon-btn" aria-label="Cerrar" disabled={busy} onClick={close}>
          <X size={19} />
        </button>
      </div>
      {children}
    </dialog>
  )
}

type FormProps = DialogProps & {
  submitLabel: string
  onSubmit: (data: FormData) => Promise<void>
  danger?: boolean
}

export function FormDialog({ title, children, submitLabel, onSubmit, danger }: FormProps) {
  const { close } = usePanel()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  return (
    <Dialog title={title} busy={busy}>
      <form
        aria-busy={busy}
        onSubmit={async (event) => {
          event.preventDefault()
          if (busy) return
          const data = new FormData(event.currentTarget)
          setError('')
          setBusy(true)
          try {
            await onSubmit(data)
          } catch (reason) {
            setError(errorMessage(reason))
          } finally {
            setBusy(false)
          }
        }}
      >
        <fieldset disabled={busy} className="fields">
          {children}
        </fieldset>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <div className="footer actions">
          <button type="button" className="btn" disabled={busy} onClick={close}>
            Cancelar
          </button>
          <button className={'btn ' + (danger ? 'danger' : 'primary')} disabled={busy} type="submit">
            {busy ? 'Enviando…' : submitLabel}
          </button>
        </div>
      </form>
    </Dialog>
  )
}
