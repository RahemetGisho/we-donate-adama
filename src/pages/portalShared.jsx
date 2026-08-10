import { TrendingUp, TrendingDown } from 'lucide-react'

export function DashHeading({ title, greeting, actions }) {
  return (
    <div className="dash-heading">
      <div>
        <h1>{title}</h1>
        {greeting && <p className="dash-greet">{greeting}</p>}
      </div>
      {actions && <div className="flex gap-2 flex-wrap">{actions}</div>}
    </div>
  )
}

export function DashCard({ icon: Icon, value, label, trend, trendDir = 'up', iconBg = 'var(--secondary-light)', iconColor = 'var(--secondary)' }) {
  return (
    <div className="dash-card">
      <span className="dash-card-icon" style={{ background: iconBg, color: iconColor }}>
        <Icon size={24} />
      </span>
      <div>
        <div className="dash-card-value">{value}</div>
        <div className="dash-card-label">{label}</div>
        {trend && (
          <span className="dash-card-trend" style={{ color: trendDir === 'up' ? 'var(--success)' : 'var(--danger)' }}>
            {trendDir === 'up' ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {trend}
          </span>
        )}
      </div>
    </div>
  )
}

export function Panel({ title, subtitle, actions, children, className = '' }) {
  return (
    <section className={`panel ${className}`}>
      <div className="panel-head">
        <div>
          <h3>{title}</h3>
          {subtitle && <p className="text-small text-secondary">{subtitle}</p>}
        </div>
        {actions}
      </div>
      <div className="panel-body">{children}</div>
    </section>
  )
}

export function ChartBars({ data, height = 220 }) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className="chart-bars" style={{ height }} aria-hidden="true">
      {data.map((d, i) => {
        const pct = (d.value / max) * 100
        return (
          <div key={i} className="chart-bar-col" title={`${d.label}: ${d.value}`}>
            <div className="chart-bar" style={{ height: `${Math.max(pct, 4)}%` }}>
              <span className="chart-value">{d.value}</span>
            </div>
            <span className="chart-bar-label">{d.label}</span>
          </div>
        )
      })}
    </div>
  )
}

export function ProgressRow({ label, value, pct, color }) {
  return (
    <div className="impact-row">
      <div className="fund-row mb-1">
        <span className="font-semibold text-small">{label}</span>
        <span className="fund-pct">{value}</span>
      </div>
      <div className="progress">
        <div className="progress-bar" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  )
}
