import { useState } from 'react'
import { Search, MoreHorizontal, UserPlus } from 'lucide-react'
import { adminUsers } from '../../data/adminData'
import { DashHeading, Panel } from '../portalShared'
import StatusPill from '../../components/StatusPill'
import { useToast } from '../../context/ToastContext'
import ConfirmDialog from '../../components/ConfirmDialog'

const ROLE_COLOR = { Donor: 'badge-secondary', Beneficiary: 'badge-info', Admin: 'badge-primary' }

export default function AdminUsers() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [confirm, setConfirm] = useState(null)
  const toast = useToast()

  const filtered = adminUsers.filter((u) => {
    const q = query.toLowerCase()
    const matchQ = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    const matchF = filter === 'All' || u.role === filter
    return matchQ && matchF
  })

  return (
    <>
      <DashHeading
        title="Users"
        greeting={`${adminUsers.length} registered users on the platform.`}
        actions={
          <button className="btn btn-primary btn-sm" onClick={() => toast.info('Add user', 'User creation form coming soon.')}>
            <UserPlus size={16} /> Add User
          </button>
        }
      />

      <Panel title="All Users" subtitle="Manage donor, beneficiary and staff accounts">
        <div className="admin-toolbar">
          <div className="projects-search">
            <Search size={18} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or email…" aria-label="Search users" />
          </div>
          <div className="filter-tabs">
            {['All', 'Donor', 'Beneficiary', 'Admin'].map((f) => (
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
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Activity</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="flex align-center gap-2">
                      <span className="avatar">{u.initials}</span>
                      <span className="font-semibold">{u.name}</span>
                    </div>
                  </td>
                  <td className="text-secondary">{u.email}</td>
                  <td><span className={`badge ${ROLE_COLOR[u.role]}`}>{u.role}</span></td>
                  <td><StatusPill status={u.status} /></td>
                  <td className="text-secondary">{u.joined}</td>
                  <td className="text-secondary">{u.donations || u.requests || 0} {u.role === 'Donor' ? 'donations' : 'requests'}</td>
                  <td>
                    <button
                      className="icon-btn"
                      style={{ width: 34, height: 34 }}
                      aria-label={`Actions for ${u.name}`}
                      onClick={() =>
                        setConfirm({
                          id: u.id,
                          name: u.name,
                          message: `Suspend or manage ${u.name}? This demo confirms the action.`
                        })
                      }
                    >
                      <MoreHorizontal size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <ConfirmDialog
        open={!!confirm}
        title={`Manage ${confirm?.name || ''}`}
        message={confirm?.message}
        confirmLabel="Suspend User"
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          toast.success('Action simulated', `${confirm.name} management action applied in demo mode.`)
          setConfirm(null)
        }}
      />
    </>
  )
}
