import { useState } from 'react'
import { Search, ShieldCheck, Filter } from 'lucide-react'
import { adminAuditLogs } from '../../data/adminData'
import { DashHeading, Panel } from '../portalShared'

export default function AdminAuditLogs() {
  const [query, setQuery] = useState('')

  const filtered = adminAuditLogs.filter((l) => {
    const q = query.toLowerCase()
    return !q || l.actor.toLowerCase().includes(q) || l.action.toLowerCase().includes(q) || l.target.toLowerCase().includes(q)
  })

  return (
    <>
      <DashHeading
        title="Audit Logs"
        greeting="Immutable record of all administrative actions."
      />

      <Panel title="Activity Log" subtitle="Every action is recorded for accountability">
        <div className="admin-toolbar">
          <div className="projects-search">
            <Search size={18} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search audit trail…" aria-label="Search audit logs" />
          </div>
          <button className="btn btn-ghost btn-sm">
            <Filter size={15} /> Export
          </button>
        </div>

        <div className="audit-list">
          {filtered.map((l) => (
            <div key={l.id} className="audit-row">
              <span className="audit-icon">
                <ShieldCheck size={17} />
              </span>
              <div className="flex-1" style={{ minWidth: 0 }}>
                <div className="font-semibold text-small">{l.action}</div>
                <div className="text-small text-secondary">
                  Actor: <strong>{l.actor}</strong> · Target: {l.target}
                </div>
              </div>
              <span className="text-small text-secondary" style={{ whiteSpace: 'nowrap' }}>{l.time}</span>
            </div>
          ))}
        </div>
      </Panel>
    </>
  )
}
