import { useState } from 'react'
import { FileText, Download, Plus, ChevronRight, BarChart3, Users, HeartHandshake, Wallet } from 'lucide-react'
import { adminReports } from '../../data/adminData'
import { DashHeading, Panel } from '../portalShared'
import { useToast } from '../../context/ToastContext'

const reportTypes = ['All', 'Donations', 'Distribution', 'Audit', 'Finance', 'Users']

export default function AdminReports() {
  const [filter, setFilter] = useState('All')
  const toast = useToast()

  const filtered = adminReports.filter((r) => filter === 'All' || r.type === filter)

  return (
    <>
      <DashHeading
        title="Reports"
        greeting="Generate and download platform reports."
        actions={
          <button className="btn btn-primary btn-sm" onClick={() => toast.info('Reports', 'Report generation coming soon.')}>
            <Plus size={16} /> Generate Report
          </button>
        }
      />

      <div className="dash-grid-3">
        <Panel title="Donations">
          <div className="report-stat">
            <HeartHandshake size={22} />
            <strong>ETB 8.5M</strong>
            <span className="text-small text-secondary">Total received</span>
          </div>
        </Panel>
        <Panel title="Beneficiaries">
          <div className="report-stat">
            <Users size={22} />
            <strong>527</strong>
            <span className="text-small text-secondary">Registered</span>
          </div>
        </Panel>
        <Panel title="Utilization">
          <div className="report-stat">
            <Wallet size={22} />
            <strong>92.4%</strong>
            <span className="text-small text-secondary">Funds to needs</span>
          </div>
        </Panel>
      </div>

      <Panel title="Available Reports">
        <div className="filter-tabs mb-4">
          {reportTypes.map((f) => (
            <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>

        <div className="report-list">
          {filtered.map((r) => (
            <div key={r.id} className="report-row">
              <span className="report-icon">
                <FileText size={20} />
              </span>
              <div className="flex-1" style={{ minWidth: 0 }}>
                <div className="font-semibold">{r.title}</div>
                <div className="text-small text-secondary">
                  {r.type} · Generated {r.generated} · {r.size}
                </div>
              </div>
              <span className="badge badge-success">Ready</span>
              <button className="btn btn-ghost btn-sm" onClick={() => toast.success('Download started', `${r.title} is being generated.`)}>
                <Download size={15} /> Download
              </button>
            </div>
          ))}
        </div>

        <button className="btn-link mt-3">
          View archived reports <ChevronRight size={14} />
        </button>
      </Panel>
    </>
  )
}
