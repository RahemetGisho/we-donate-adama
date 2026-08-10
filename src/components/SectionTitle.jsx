export default function SectionTitle({ eyebrow, title, subtitle, center = false, className = '' }) {
  return (
    <div className={`section-head ${center ? 'center' : ''} ${className}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}
