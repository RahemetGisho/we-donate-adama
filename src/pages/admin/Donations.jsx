import { Search } from 'lucide-react'
import { adminDonations } from '../../data/adminData'
import { DashHeading, Panel } from '../portalShared'
import StatusPill from '../../components/StatusPill'
import { useState } from 'react'

export default function AdminDonations() {
  const [query, setQuery] = useState('')

  const filtered = adminDonations.filter((d) => {
    const q = query.toLowerCase()
    return !q || d.donor.toLowerCase().includes(q) || d.project.toLowerCase().includes(q) || d.id.toLowerCase().includes(q)
  })

  return (
    <>
      <DashHeading title="Donations" greeting="Monitor all donation activity on the platform." />

      <Panel title="All Donations" subtitle="Track contributions, methods and statuses">
        <div className="admin-toolbar">
          <div className="projects-search">
            <Search size={18} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search donations…" aria-label="Search donations" />
          </div>
        </div>

        <div className="table-wrap" style={{ border: 'none', boxShadow: 'none', borderRadius: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Donation ID</th>
                <th>Donor</th>
                <th>Project</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => (
                <tr key={d.id}>
                  <td className="text-secondary">{d.id}</td>
                  <td className="font-semibold">{d.donor}</td>
                  <td>{d.project}</td>
                  <td className="font-semibold">ETB {d.amount.toLocaleString()}</td>
                  <td className="text-secondary">{d.method}</td>
                  <td className="text-secondary">{d.date}</td>
                  <td><StatusPill status={d.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  )
}
