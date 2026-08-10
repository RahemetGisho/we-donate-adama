import { useEffect } from 'react'
import { X, AlertTriangle } from 'lucide-react'

export default function ConfirmDialog({ open, title = 'Are you sure?', message = '', confirmLabel = 'Confirm', cancelLabel = 'Cancel', onConfirm, onCancel, danger = false }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onCancel])

  if (!open) return null

  return (
    <div className="modal-overlay" onClick={onCancel} role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal-panel" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-body" style={{ textAlign: 'center' }}>
          <span className={`confirm-icon ${danger ? 'danger' : ''}`}>
            <AlertTriangle size={30} />
          </span>
          <h3 className="mt-3">{title}</h3>
          {message && <p className="text-secondary mt-1">{message}</p>}
          <div className="mt-4 flex gap-2">
            <button className={`btn flex-1 ${danger ? 'btn-danger' : 'btn-primary'}`} onClick={onConfirm}>
              {confirmLabel}
            </button>
            <button className="btn btn-ghost flex-1" onClick={onCancel}>
              {cancelLabel}
            </button>
          </div>
          <button className="modal-close" style={{ position: 'absolute', top: 12, right: 12 }} onClick={onCancel} aria-label="Close">
            <X size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
