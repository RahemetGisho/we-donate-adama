import { useState } from 'react'
import { Search, BadgeCheck, Eye } from 'lucide-react'
import { adminBeneficiaries } from '../../data/adminData'
import { DashHeading, Panel } from '../portalShared'
import StatusPill from '../../components/StatusPill'
import { useToast } from '../../context/ToastContext'

export default function AdminBeneficiaries() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const toast = useToast()

  const filtered = adminBeneficiaries.filter((b) => {
    const q = query.toLowerCase()
    const matchQ = !q || b.name.toLowerCase().includes(q) || b.kebele.toLowerCase().includes(q)
    const matchF = filter === 'All' || b.status === filter
    return matchQ && matchF
  })

  return (
    <>
      <DashHeading
        title="Beneficiaries"
        greeting="Verify and manage registered beneficiaries."
      />

      <Panel title="Beneficiary Directory" subtitle="Beneficiaries and their verification status">
        <div className="admin-toolbar">
          <div className="projects-search">
            <Search size={18} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search beneficiaries…" aria-label="Search beneficiaries" />
          </div>
          <div className="filter-tabs">
            {['All', 'Verified', 'Pending', 'Rejected'].map((f) => (
              <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrap" style={{ border: 'none', boxShadow: 'none', borderRadius: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Beneficiary</th>
                <th>ID</th>
                <th>Kebele</th>
                <th>Category</th>
                <th>Verified Date</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td>
                    <div className="flex align-center gap-2">
                      <span className="avatar">{b.initials}</span>
                      <span className="font-semibold">{b.name}</span>
                    </div>
                  </td>
                  <td className="text-secondary">{b.id}</td>
                  <td className="text-secondary">{b.kebele}</td>
                  <td>{b.category}</td>
                  <td className="text-secondary">{b.verifiedDate}</td>
                  <td>
                    {b.status === 'Verified' ? (
                      <span className="status-pill status-verified">
                        <BadgeCheck size={13} /> Verified
                      </span>
                    ) : (
                      <StatusPill status={b.status} />
                    )}
                  </td>
                  <td>
                    <div className="flex gap-1">
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => toast.info('Verify', `Verification flow for ${b.name} is coming soon.`)}
                      >
                        {b.status === 'Pending' ? 'Verify' : 'View'}
                      </button>
                      <button className="icon-btn" style={{ width: 34, height: 34 }} aria-label={`View ${b.name}`} onClick={() => toast.info('Profile', `Full profile for ${b.name} coming soon.`)}>
                        <Eye size={16} />
                      </button>
                    </div>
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
