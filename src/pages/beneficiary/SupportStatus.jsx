import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Search, ClipboardList, UserCheck, Building2, BadgeCheck, Heart, Truck, PackageCheck } from 'lucide-react'
import { requestService } from '../../services'
import { DashHeading } from '../portalShared'
import Loading from '../../components/Loading'

const STEP_ICONS = {
  identified: Search,
  kebele: ClipboardList,
  woreda: UserCheck,
  approval: Building2,
  published: BadgeCheck,
  funded: Heart,
  distribution: Truck,
  delivered: PackageCheck
}

export default function SupportStatus() {
  const [steps, setSteps] = useState(null)
  const [currentIdx, setCurrentIdx] = useState(1)

  useEffect(() => {
    requestService.getStatusSteps().then((s) => {
      setSteps(s)
      setCurrentIdx(1)
    })
  }, [])

  if (!steps) return <Loading title="Loading support status…" />

  return (
    <>
      <DashHeading
        title="Support Status"
        greeting="Follow your request through the official verification and delivery workflow."
      />

      <div className="card support-flow-card">
        {steps.map((s, i) => {
          const Icon = STEP_ICONS[s.key] || Search
          const done = i <= currentIdx
          return (
            <div key={s.key} className={`support-step ${done ? 'done' : ''} ${i === currentIdx ? 'current' : ''}`}>
              <span className="support-step-icon">
                {done ? <Icon size={20} /> : <span className="support-step-num">{i + 1}</span>}
              </span>
              <div className="support-step-info">
                <strong>{s.label}</strong>
                <p className="text-small text-secondary">{s.desc}</p>
              </div>
              <span className="support-step-check">
                {i < currentIdx ? <CheckCircle2 size={16} /> : null}
              </span>
            </div>
          )
        })}
      </div>

      <div className="support-current card mt-4">
        <span className="badge badge-warning">Currently at</span>
        <h3 className="mt-2">{steps[currentIdx].label}</h3>
        <p className="text-small text-secondary">
          Your request REQ-2026-0142 is currently at the <strong>{steps[currentIdx].label}</strong> stage.
          Estimated time remaining: 5–10 working days.
        </p>
        <div className="mt-3">
          <Link to="/beneficiary/requests" className="btn btn-primary btn-sm">
            View My Requests
          </Link>
        </div>
      </div>
    </>
  )
}
