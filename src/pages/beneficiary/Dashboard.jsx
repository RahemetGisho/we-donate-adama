import { Link } from 'react-router-dom'
import { ClipboardList, CheckCircle2, Wallet, FilePlus2, Eye, ArrowRight, ShieldCheck } from 'lucide-react'
import { DashHeading, DashCard, Panel } from '../portalShared'
import StatusPill from '../../components/StatusPill'
import { requests } from '../../data/beneficiaryData'

export default function BeneficiaryDashboard() {
  const active = requests.filter((r) => r.status === 'Under Review' || r.status === 'Approved')
  const approved = requests.filter((r) => r.status === 'Approved').length

  return (
    <>
      <DashHeading
        title="Good Day, Sara"
        greeting="Track your support requests and their verification progress."
        actions={
          <Link to="/beneficiary/request/create" className="btn btn-primary btn-sm">
            <FilePlus2 size={16} /> New Request
          </Link>
        }
      />

      <div className="dash-cards">
        <DashCard icon={ClipboardList} value={String(active.length)} label="Active Requests" iconBg="var(--info-soft)" iconColor="var(--info)" />
        <DashCard icon={CheckCircle2} value={String(approved)} label="Approved Requests" iconBg="var(--secondary-light)" iconColor="var(--secondary)" />
        <DashCard icon={Wallet} value="ETB 4,500" label="Support Received" iconBg="var(--accent-soft)" iconColor="#9C6B0A" />
        <DashCard icon={ShieldCheck} value="Under Review" label="Current Request Status" iconBg="var(--warning-soft)" iconColor="#9C6B0A" />
      </div>

      <Panel
        title="My Support Requests"
        subtitle="Track verification and approval progress"
        actions={<Link to="/beneficiary/requests" className="btn-link">View all <ArrowRight size={15} /></Link>}
      >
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
              </div>
              <div className="flex gap-2">
                <Link to={`/beneficiary/requests/${r.id}`} className="btn btn-ghost btn-sm flex-1">
                  <Eye size={15} /> View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </>
  )
}
