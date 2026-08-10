import { Link } from 'react-router-dom'
import { FilePlus2, Eye } from 'lucide-react'
import { requests } from '../../data/beneficiaryData'
import { DashHeading } from '../portalShared'
import StatusPill from '../../components/StatusPill'

export default function BeneficiaryRequests() {
  return (
    <>
      <DashHeading
        title="My Requests"
        greeting="All your support requests and their current status."
        actions={
          <Link to="/beneficiary/request/create" className="btn btn-primary btn-sm">
            <FilePlus2 size={16} /> Create Request
          </Link>
        }
      />

      <div className="status-legend mb-4">
        <span>Status colors:</span>
        <span className="status-pill status-draft">Draft</span>
        <span className="status-pill status-submitted">Submitted</span>
        <span className="status-pill status-review">Under Review</span>
        <span className="status-pill status-approved">Approved</span>
        <span className="status-pill status-rejected">Rejected</span>
        <span className="status-pill status-completed">Completed</span>
      </div>

      <div className="request-cards">
        {requests.map((r) => (
          <div key={r.id} className="request-card card">
            <div className="request-card-head">
              <span className="request-cat">{r.category}</span>
              <StatusPill status={r.status} />
            </div>
            <h3>{r.title}</h3>
            <p className="text-small text-secondary">{r.description}</p>
            <div className="request-card-meta">
              <span>Request ID: <strong>{r.id}</strong></span>
              <span>Submitted: <strong>{r.submitted}</strong></span>
              <span>Requested: <strong>ETB {r.amount.toLocaleString()}</strong></span>
            </div>
            <div className="flex gap-2">
              <Link to={`/beneficiary/requests/${r.id}`} className="btn btn-ghost btn-sm flex-1">
                <Eye size={15} /> View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
