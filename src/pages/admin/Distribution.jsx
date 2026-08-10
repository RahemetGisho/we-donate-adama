import { useState } from 'react'
import { MapPin, CalendarDays, Package, Play, CheckCircle2 } from 'lucide-react'
import { adminDistribution } from '../../data/adminData'
import { DashHeading, Panel } from '../portalShared'
import StatusPill from '../../components/StatusPill'
import { useToast } from '../../context/ToastContext'

export default function AdminDistribution() {
  const [rows, setRows] = useState(adminDistribution)
  const toast = useToast()

  const advance = (id) => {
    setRows((rs) =>
      rs.map((r) =>
        r.id === id
          ? {
              ...r,
              status:
                r.status === 'Planned' ? 'Preparing' : r.status === 'Preparing' ? 'In Progress' : 'Completed'
            }
          : r
      )
    )
    toast.success('Distribution updated', `${id} status advanced.`)
  }

  return (
    <>
      <DashHeading
        title="Distribution"
        greeting="Plan and track the delivery of support to beneficiaries."
      />

      <div className="dash-cards">
        <div className="dash-card">
          <span className="dash-card-icon" style={{ background: 'var(--info-soft)', color: 'var(--info)' }}>
            <CalendarDays size={24} />
          </span>
          <div>
            <div className="dash-card-value">{rows.filter((r) => r.status === 'Planned').length}</div>
            <div className="dash-card-label">Planned</div>
          </div>
        </div>
        <div className="dash-card">
          <span className="dash-card-icon" style={{ background: 'var(--warning-soft)', color: '#9C6B0A' }}>
            <Package size={24} />
          </span>
          <div>
            <div className="dash-card-value">{rows.filter((r) => r.status === 'Preparing').length}</div>
            <div className="dash-card-label">Preparing</div>
          </div>
        </div>
        <div className="dash-card">
          <span className="dash-card-icon" style={{ background: 'var(--secondary-light)', color: 'var(--secondary)' }}>
            <Play size={24} />
          </span>
          <div>
            <div className="dash-card-value">{rows.filter((r) => r.status === 'In Progress').length}</div>
            <div className="dash-card-label">In Progress</div>
          </div>
        </div>
        <div className="dash-card">
          <span className="dash-card-icon" style={{ background: 'var(--accent-soft)', color: '#9C6B0A' }}>
            <CheckCircle2 size={24} />
          </span>
          <div>
            <div className="dash-card-value">{rows.filter((r) => r.status === 'Completed').length}</div>
            <div className="dash-card-label">Completed</div>
          </div>
        </div>
      </div>

      <Panel title="Distribution Schedule" subtitle="Advance each operation as it moves through its stages">
        <div className="table-wrap" style={{ border: 'none', boxShadow: 'none', borderRadius: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Distribution</th>
                <th>Project</th>
                <th>Location</th>
                <th>Scheduled</th>
                <th>Units</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <tr key={d.id}>
                  <td className="text-secondary font-semibold">{d.id}</td>
                  <td>{d.project}</td>
                  <td className="text-secondary">
                    <span className="flex align-center gap-1"><MapPin size={13} /> {d.location}</span>
                  </td>
                  <td className="text-secondary">{d.scheduled}</td>
                  <td>{d.units}</td>
                  <td><StatusPill status={d.status} /></td>
                  <td>
                    {d.status !== 'Completed' && (
                      <button className="btn btn-ghost btn-sm" onClick={() => advance(d.id)}>
                        Advance
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  )
}
