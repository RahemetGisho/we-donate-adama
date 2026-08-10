import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, FileText, Download, MapPin, CalendarDays, BadgeCheck } from 'lucide-react'
import { requestService } from '../../services'
import { DashHeading } from '../portalShared'
import StatusPill from '../../components/StatusPill'
import Loading from '../../components/Loading'
import { useToast } from '../../context/ToastContext'

export default function RequestDetails() {
  const { id } = useParams()
  const [request, setRequest] = useState(null)
  const navigate = useNavigate()
  const toast = useToast()

  useEffect(() => {
    requestService.getRequest(id).then((r) => {
      if (!r) navigate('/beneficiary/requests', { replace: true })
      else setRequest(r)
    })
  }, [id, navigate])

  if (!request) return <Loading title="Loading request details…" />

  return (
    <>
      <DashHeading
        title="Request Details"
        actions={
          <Link to="/beneficiary/requests" className="btn btn-ghost btn-sm">
            <ArrowLeft size={16} /> Back
          </Link>
        }
      />

      <div className="request-detail-grid">
        <div className="flex flex-col gap-6">
          <div className="card" style={{ padding: 26 }}>
            <div className="request-card-head mb-3">
              <span className="request-cat">{request.category}</span>
              <StatusPill status={request.status} />
            </div>
            <h2 style={{ fontSize: '1.4rem' }}>{request.title}</h2>
            <p className="text-secondary mt-2">{request.description}</p>

            <div className="request-info-grid mt-4">
              <div className="request-info-item">
                <span>Request ID</span>
                <strong>{request.id}</strong>
              </div>
              <div className="request-info-item">
                <span>Submitted</span>
                <strong>{request.submitted}</strong>
              </div>
              <div className="request-info-item">
                <span>Last Updated</span>
                <strong>{request.updated}</strong>
              </div>
              <div className="request-info-item">
                <span>Requested Support</span>
                <strong>ETB {request.amount.toLocaleString()}</strong>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 26 }}>
            <h3 className="mb-3">Supporting Documents</h3>
            <div className="doc-list">
              {request.attachments.map((a) => (
                <div key={a} className="doc-row">
                  <FileText size={18} className="text-secondary" />
                  <span className="flex-1">{a}</span>
                  <button className="btn-link text-small" onClick={() => toast.success('Download', `${a} download started.`)}>
                    <Download size={14} /> Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: 26 }}>
          <h3 className="mb-3">Verification Progress</h3>
          {request.stage && (
            <div className="mini-flow">
              {['Identified', 'Kebele', 'Woreda', 'Approved', 'Published', 'Delivered'].map((s, i) => (
                <div key={s} className={`mini-flow-step ${i <= request.stageIndex ? 'done' : ''}`}>
                  <span className="mini-flow-dot">{i < request.stageIndex && <BadgeCheck size={12} />}</span>
                  <span className="text-small">{s}</span>
                </div>
              ))}
            </div>
          )}
          <p className="text-small text-secondary mt-3">
            {request.status === 'Under Review' &&
              'Your request is being reviewed by the Woreda social welfare office. This usually takes 5–10 working days.'}
            {request.status === 'Approved' &&
              'Your request was approved and published. Donor support is now open.'}
            {request.status === 'Completed' &&
              'Your request was fully delivered. Thank you for your patience and trust.'}
          </p>
          <Link to="/beneficiary/support-status" className="btn btn-outline btn-sm mt-4">
            <MapPin size={15} /> View Full Status
          </Link>
        </div>
      </div>
    </>
  )
}
