import { Link } from 'react-router-dom'
import {
  Users, UserCheck, HeartHandshake, ClipboardCheck, ArrowRight, TrendingUp, Package, ShieldCheck
} from 'lucide-react'
import { DashHeading, DashCard, Panel, ChartBars } from '../portalShared'
import StatusPill from '../../components/StatusPill'
import { adminStats, adminRequests, categoryDonationData } from '../../data/adminData'

export default function AdminDashboard() {
  return (
    <>
      <DashHeading
        title="Administrator Dashboard"
        greeting="Overview of platform activity and community support operations."
      />

      <div className="dash-cards">
        <DashCard icon={Users} value="1,843" label="Total Users" trend="+4.2% this month" iconBg="var(--info-soft)" iconColor="var(--info)" />
        <DashCard icon={UserCheck} value="527" label="Beneficiaries" trend="+23 this month" />
        <DashCard icon={HeartHandshake} value="ETB 812K" label="Donations This Month" trend="+12.4%" iconBg="var(--accent-soft)" iconColor="#9C6B0A" />
        <DashCard icon={ClipboardCheck} value="23" label="Pending Requests" trend="Needs review" iconBg="var(--warning-soft)" iconColor="#9C6B0A" />
      </div>

      <div className="dash-grid-2">
        <Panel title="Donations by Category" subtitle="Distribution across verified project categories" actions={<span className="badge badge-secondary">This month</span>}>
          <ChartBars data={categoryDonationData} />
        </Panel>

        <Panel title="Requires Action" subtitle="Requests waiting for review">
          <div className="action-list">
            {adminRequests.filter((r) => r.status === 'Pending' || r.status === 'Under Review').slice(0, 4).map((r) => (
              <div key={r.id} className="action-item">
                <div className="flex-1" style={{ minWidth: 0 }}>
                  <div className="font-semibold text-small">{r.beneficiary} — {r.category}</div>
                  <span className="text-small text-secondary">{r.id} · {r.submitted}</span>
                </div>
                <StatusPill status={r.status} />
                <Link to="/admin/requests" className="btn-link text-small">Review</Link>
              </div>
            ))}
          </div>
          <Link to="/admin/requests" className="btn-link mt-3">
            View all requests <ArrowRight size={15} />
          </Link>
        </Panel>
      </div>

      <div className="dash-grid-3">
        <Panel title="Distribution" subtitle="Active operations">
          <div className="flex align-center justify-between">
            <span className="font-bold" style={{ fontSize: '1.6rem', color: 'var(--primary)' }}>{adminStats.distributionActive}</span>
            <span className="badge badge-success">Live</span>
          </div>
          <Link to="/admin/distribution" className="btn-link mt-3"><Package size={15} /> Manage distribution <ArrowRight size={15} /></Link>
        </Panel>

        <Panel title="Verification" subtitle="Beneficiary status">
          <div className="flex align-center justify-between">
            <span className="font-bold" style={{ fontSize: '1.6rem', color: 'var(--primary)' }}>
              {adminStats.verifiedBeneficiaries}
            </span>
            <span className="badge badge-success">
              <ShieldCheck size={13} /> Verified
            </span>
          </div>
          <span className="text-small text-secondary">
            {adminStats.totalBeneficiaries - adminStats.verifiedBeneficiaries} awaiting verification
          </span>
          <Link to="/admin/beneficiaries" className="btn-link mt-3">Manage <ArrowRight size={15} /></Link>
        </Panel>

        <Panel title="Active Now" subtitle="People using the platform">
          <div className="flex align-center justify-between">
            <span className="font-bold" style={{ fontSize: '1.6rem', color: 'var(--primary)' }}>{adminStats.activeNow}</span>
            <span className="badge badge-secondary">Online</span>
          </div>
          <span className="text-small text-secondary">Real-time platform activity</span>
        </Panel>
      </div>

      <Panel title="Recent Support Requests" actions={<Link to="/admin/requests" className="btn-link">View all <ArrowRight size={15} /></Link>}>
        <div className="table-wrap" style={{ border: 'none', boxShadow: 'none', borderRadius: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Beneficiary</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Submitted</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {adminRequests.slice(0, 5).map((r) => (
                <tr key={r.id}>
                  <td className="text-secondary">{r.id}</td>
                  <td className="font-semibold">{r.beneficiary}</td>
                  <td>{r.category}</td>
                  <td>ETB {r.amount.toLocaleString()}</td>
                  <td className="text-secondary">{r.submitted}</td>
                  <td><StatusPill status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  )
}
