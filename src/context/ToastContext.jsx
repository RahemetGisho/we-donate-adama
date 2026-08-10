import { createContext, useContext, useState, useCallback, useRef } from 'react'
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

let idCounter = 0

function ToastIcon({ type }) {
  if (type === 'success') return <CheckCircle2 size={20} />
  if (type === 'error') return <XCircle size={20} />
  if (type === 'warning') return <AlertTriangle size={20} />
  return <Info size={20} />
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef({})

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
    clearTimeout(timers.current[id])
    delete timers.current[id]
  }, [])

  const push = useCallback(
    ({ type = 'info', title = '', message = '' }) => {
      const id = ++idCounter
      setToasts((prev) => [...prev, { id, type, title, message }])
      timers.current[id] = setTimeout(() => dismiss(id), 5000)
      return id
    },
    [dismiss]
  )

  const api = {
    success: (title, message) => push({ type: 'success', title, message }),
    error: (title, message) => push({ type: 'error', title, message }),
    warning: (title, message) => push({ type: 'warning', title, message }),
    info: (title, message) => push({ type: 'info', title, message })
  }

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toast-stack" role="region" aria-label="Notifications">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`} role="alert">
            <span className="toast-icon">
              <ToastIcon type={t.type} />
            </span>
            <div>
              {t.title && <div className="toast-title">{t.title}</div>}
              {t.message && <div className="toast-msg">{t.message}</div>}
            </div>
            <button className="toast-close" onClick={() => dismiss(t.id)} aria-label="Dismiss notification">
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
