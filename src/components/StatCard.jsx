import { useCountUpOnView } from '../hooks/useCountUp'

export default function StatCard({ icon: Icon, value, suffix = '', prefix = '', label, decimals = 0, delay = 0, variant = 'default' }) {
  const [ref, count, visible] = useCountUpOnView(Number(value), {
    format: (v) => {
      const fixed = v.toFixed(decimals)
      const parts = fixed.split('.')
      parts[0] = Number(parts[0]).toLocaleString('en-US')
      return parts.join('.')
    }
  })

  return (
    <div ref={ref} className={`card card-hover stat-card stat-${variant}`}>
      <div className="stat-icon">
        <Icon size={26} strokeWidth={1.8} />
      </div>
      <div className="stat-value">
        {prefix}
        {visible ? count : 0}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  )
}
