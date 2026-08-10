import { Link } from 'react-router-dom'
import {
  Wallet, FolderOpen, Users, Activity, ArrowRight, Download, HeartHandshake
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { DashHeading, DashCard, Panel, ChartBars, ProgressRow } from '../portalShared'
import { donationChart, donations } from '../../data/donorData'
import StatusPill from '../../components/StatusPill'

const hour = new Date().getHours()
const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening'

const recent = donations.slice(0, 4)

export default function DonorDashboard() {
  const { user } = useAuth()
  const firstName = user?.name?.split(' ')[0] || 'Donor'

  return (
    <>
      <DashHeading
        title={`${greeting}, ${firstName}`}
        greeting="Here is what is happening with your donations and impact."
        actions={
          <>
            <Link to="/donor/projects" className="btn btn-primary btn-sm">
              <HeartHandshake size={16} /> Donate Now
            </Link>
          </>
        }
      />

      <div className="dash-cards">
        <DashCard icon={Wallet} value="ETB 25,400" label="Total Donated" trend="+12% this quarter" />
        <DashCard icon={FolderOpen} value="12" label="Projects Supported" trend="+2 this month" />
        <DashCard icon={Users} value="85" label="People Impacted" trend="+18 this month" iconBg="var(--accent-soft)" iconColor="#9C6B0A" />
        <DashCard icon={Activity} value="4" label="Active Donations" trend="Ongoing" iconBg="var(--info-soft)" iconColor="var(--info)" />
      </div>

      <div className="dash-grid-2">
        <Panel title="Donation Overview" subtitle="Your donations by month" actions={<span className="badge badge-secondary">Last 6 months</span>}>
          <ChartBars data={donationChart} />
        </Panel>

        <Panel title="Impact Summary" subtitle="You have helped:">
          <ProgressRow label="Students" value="45" pct={52} color="var(--info)" />
          <ProgressRow label="Families" value="12" pct={28} color="var(--secondary)" />
          <ProgressRow label="Schools" value="2" pct={12} color="var(--accent)" />
          <ProgressRow label="Community centers" value="1" pct={8} color="var(--danger)" />
          <div className="impact-note mt-3">
            <span className="badge badge-success">Well done!</span>
            <p className="text-small text-secondary">
              Your contributions have directly supported 85 people across Adama.
            </p>
          </div>
        </Panel>
      </div>

      <Panel
        title="Recent Donations"
        actions={<Link to="/donor/donations" className="btn-link">View all <ArrowRight size={15} /></Link>}
      >
        <div className="table-wrap" style={{ border: 'none', boxShadow: 'none', borderRadius: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((d) => (
                <tr key={d.id}>
                  <td>
                    <Link to={`/projects/${d.projectId}`} className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {d.project}
                    </Link>
                  </td>
                  <td className="font-semibold">ETB {d.amount.toLocaleString()}</td>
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
