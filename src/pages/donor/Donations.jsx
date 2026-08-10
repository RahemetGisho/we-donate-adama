import { Link } from 'react-router-dom'
import { Download, Filter } from 'lucide-react'
import { donationService } from '../../services'
import { DashHeading, Panel } from '../portalShared'
import StatusPill from '../../components/StatusPill'
import { useEffect, useState } from 'react'
import Loading from '../../components/Loading'

export default function DonorDonations() {
  const [items, setItems] = useState(null)

  useEffect(() => {
    donationService.listDonations().then(setItems)
  }, [])

  if (!items) return <Loading title="Loading your donations…" />

  return (
    <>
      <DashHeading
        title="My Donations"
        greeting="Every contribution is tracked and receipted."
        actions={
          <button className="btn btn-ghost btn-sm">
            <Filter size={16} /> Filter
          </button>
        }
      />

      <Panel title="Donation History" subtitle={`${items.length} donations recorded`}>
        <div className="table-wrap" style={{ border: 'none', boxShadow: 'none', borderRadius: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Donation ID</th>
                <th>Project</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Date</th>
                <th>Status</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {items.map((d) => (
                <tr key={d.id}>
                  <td className="text-secondary">{d.id}</td>
                  <td>
                    <Link to={`/donor/donations/${d.id}`} className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {d.project}
                    </Link>
                  </td>
                  <td className="font-semibold">ETB {d.amount.toLocaleString()}</td>
                  <td className="text-secondary">{d.method}</td>
                  <td className="text-secondary">{d.date}</td>
                  <td>
                    <StatusPill status={d.status} />
                  </td>
                  <td>
                    <Link to="/donor/receipts" className="btn-link text-small">
                      <Download size={14} /> Receipt
                    </Link>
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
