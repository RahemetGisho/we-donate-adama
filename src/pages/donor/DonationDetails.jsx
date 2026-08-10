import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Download, Share2, BadgeCheck } from 'lucide-react'
import { donationService } from '../../services'
import { DashHeading } from '../portalShared'
import Loading from '../../components/Loading'
import { useToast } from '../../context/ToastContext'

export default function DonationDetails() {
  const { id } = useParams()
  const [donation, setDonation] = useState(null)
  const navigate = useNavigate()
  const toast = useToast()

  useEffect(() => {
    donationService.getDonation(id).then((d) => {
      if (!d) navigate('/donor/donations', { replace: true })
      else setDonation(d)
    })
  }, [id, navigate])

  if (!donation) return <Loading title="Loading donation details…" />

  const impact = donation.impact || {}

  return (
    <>
      <DashHeading
        title="Donation Details"
        actions={
          <Link to="/donor/donations" className="btn btn-ghost btn-sm">
            <ArrowLeft size={16} /> Back
          </Link>
        }
      />

      <div className="donation-detail-wrap">
        <div className="donation-receipt card">
          <div className="donation-receipt-head">
            <div>
              <span className="badge badge-success">
                <BadgeCheck size={13} /> Verified Donation
              </span>
              <h2 className="mt-2">{donation.project}</h2>
              <p className="text-small text-secondary">Donation ID: {donation.id}</p>
            </div>
            <StatusBanner status={donation.status} />
          </div>

          <div className="donation-detail-grid">
            <div className="dd-item">
              <span>Amount</span>
              <strong>ETB {donation.amount.toLocaleString()}</strong>
            </div>
            <div className="dd-item">
              <span>Method</span>
              <strong>{donation.method}</strong>
            </div>
            <div className="dd-item">
              <span>Date</span>
              <strong>{donation.date}</strong>
            </div>
            <div className="dd-item">
              <span>Status</span>
              <strong className="text-success">{donation.status}</strong>
            </div>
          </div>

          <div className="donation-impact mt-4">
            <h3>Your Impact</h3>
            <div className="impact-chips">
              {Object.entries(impact).map(([k, v]) => (
                <span key={k} className="impact-chip">
                  <strong>{v}</strong> {k}
                </span>
              ))}
              {Object.keys(impact).length === 0 && (
                <span className="text-small text-secondary">Impact report will be published after distribution.</span>
              )}
            </div>
          </div>

          <div className="donation-timeline mt-4">
            <h3>Donation Journey</h3>
            {[
              { label: 'Donation received', desc: `${donation.id} recorded on ${donation.date}`, done: true },
              { label: 'Funds allocated', desc: 'Allocated to the verified project budget', done: true },
              { label: 'Procurement', desc: 'Materials acquired with documented receipts', done: donation.status === 'Completed' },
              { label: 'Distribution', desc: 'Support delivered to verified beneficiaries', done: donation.status === 'Completed' }
            ].map((t, i) => (
              <div key={i} className={`journey-step ${t.done ? 'done' : ''}`}>
                <span className="journey-dot">{t.done && <BadgeCheck size={13} />}</span>
                <div>
                  <strong>{t.label}</strong>
                  <p className="text-small text-secondary">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="donation-actions mt-4">
            <Link to="/donor/receipts" className="btn btn-primary">
              <Download size={17} /> Download Receipt
            </Link>
            <button className="btn btn-ghost" onClick={() => toast.success('Link copied', 'Donation link copied.')}>
              <Share2 size={17} /> Share
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

function StatusBanner({ status }) {
  const map = {
    Completed: { cls: 'status-approved', text: 'Completed' },
    Pending: { cls: 'status-review', text: 'Pending' },
    Processing: { cls: 'status-submitted', text: 'Processing' }
  }
  const s = map[status] || map.Completed
  return <span className={`status-pill ${s.cls}`}>{s.text}</span>
}
