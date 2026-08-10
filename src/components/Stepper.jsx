import { Check } from 'lucide-react'

export default function Stepper({ steps = [], current = 0 }) {
  return (
    <div className="stepper-wide" role="list" aria-label="Progress">
      {steps.map((s, i) => (
        <div
          key={s}
          className={`stepper-step ${i < current ? 'done' : ''} ${i === current ? 'active' : ''}`}
          role="listitem"
        >
          <div className="stepper-circle">{i < current ? <Check size={15} /> : i + 1}</div>
          <span className="stepper-label">{s}</span>
        </div>
      ))}
    </div>
  )
}
