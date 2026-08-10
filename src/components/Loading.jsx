import { Loader2, PackageOpen } from 'lucide-react'

export default function Loading({ icon = 'spinner', title = 'Loading…', message = '', className = '' }) {
  return (
    <div className={`loading-wrap ${className}`}>
      {icon === 'spinner' ? (
        <span className="spinner spinner-dark" style={{ width: 34, height: 34 }} />
      ) : (
        <span className="empty-icon">
          <PackageOpen size={40} />
        </span>
      )}
      <div>
        <div className="font-semibold" style={{ fontSize: '1.05rem' }}>
          {title}
        </div>
        {message && <p className="text-small text-secondary mt-1">{message}</p>}
      </div>
    </div>
  )
}

export function SkeletonCard() {
  return (
    <div className="card">
      <div className="skeleton" style={{ height: 180 }} />
      <div style={{ padding: 20 }}>
        <div className="skeleton" style={{ height: 18, marginBottom: 10 }} />
        <div className="skeleton" style={{ height: 12, marginBottom: 8 }} />
        <div className="skeleton" style={{ height: 12, marginBottom: 18 }} />
        <div className="skeleton" style={{ height: 34 }} />
      </div>
    </div>
  )
}

export function PageLoading() {
  return (
    <div className="loading-wrap" style={{ minHeight: '60vh' }}>
      <Loader2 className="anim-pulse" size={40} color="var(--secondary)" />
      <div className="font-semibold" style={{ fontSize: '1.05rem' }}>
        Loading page…
      </div>
    </div>
  )
}
