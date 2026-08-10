import { useState } from 'react'
import { Check, X, Eye, Search } from 'lucide-react'
import { adminRequests } from '../../data/adminData'
import { DashHeading, Panel } from '../portalShared'
import StatusPill from '../../components/StatusPill'
import { useToast } from '../../context/ToastContext'

const PRIORITY = { High: 'badge-danger', Medium: 'badge-warning', Low: 'badge-neutral' }

export default function AdminRequests() {
  const [rows, setRows] = useState(adminRequests)
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const toast = useToast()

  const act = (id, action) => {
    setRows((rs) =>
      rs.map((r) => (r.id === id ? { ...r, status: action === 'approve' ? 'Approved' : 'Rejected' } : r))
    )
    toast.success(
      action === 'approve' ? 'Request approved' : 'Request rejected',
      `${id} has been ${action === 'approve' ? 'approved and queued for publication' : 'rejected'}.`
    )
  }

  const filtered = rows.filter((r) => {
    const matchF = filter === 'All' || r.status === filter
    const matchQ = !query || r.beneficiary.toLowerCase().includes(query.toLowerCase()) || r.id.toLowerCase().includes(query.toLowerCase())
    return matchF && matchQ
  })

  return (
    <>
      <DashHeading
        title="Support Requests"
        greeting="Review, approve or reject support requests from beneficiaries."
      />

      <Panel title="Request Queue" subtitle="Verify documents and approve verified needs">
        <div className="admin-toolbar">
          <div className="projects-search">
            <Search size={18} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search requests…" aria-label="Search requests" />
          </div>
          <div className="filter-tabs">
            {['All', 'Pending', 'Under Review', 'Approved', 'Rejected', 'Completed'].map((f) => (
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
                <th>Request ID</th>
                <th>Beneficiary</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Submitted</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td className="text-secondary">{r.id}</td>
                  <td className="font-semibold">{r.beneficiary}</td>
                  <td>{r.category}</td>
                  <td>ETB {r.amount.toLocaleString()}</td>
                  <td className="text-secondary">{r.submitted}</td>
                  <td><span className={`badge ${PRIORITY[r.priority]}`}>{r.priority}</span></td>
                  <td><StatusPill status={r.status} /></td>
                  <td>
                    {r.status === 'Pending' || r.status === 'Under Review' ? (
                      <div className="flex gap-1">
                        <button className="btn btn-success btn-sm" style={{ background: 'var(--success)' }} onClick={() => act(r.id, 'approve')} aria-label={`Approve ${r.id}`}>
                          <Check size={15} />
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => act(r.id, 'reject')} aria-label={`Reject ${r.id}`}>
                          <X size={15} />
                        </button>
                        <button className="icon-btn" style={{ width: 34, height: 34 }} aria-label={`Review ${r.id}`} onClick={() => toast.info('Review', `Document review for ${r.id} coming soon.`)}>
                          <Eye size={16} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-small text-secondary">{r.status}</span>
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
