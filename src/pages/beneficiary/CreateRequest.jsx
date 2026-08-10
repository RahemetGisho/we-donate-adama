import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft, ChevronRight, Upload, FileText, CheckCircle2,
  Utensils, BookOpen, HeartPulse, Home, Siren, Shirt, Package, User, Phone, MapPin, BadgeCheck
} from 'lucide-react'
import Stepper from '../../components/Stepper'
import { requestService } from '../../services'
import { useToast } from '../../context/ToastContext'
import { requestCategories } from '../../data/beneficiaryData'
import { DashHeading } from '../portalShared'
import './CreateRequest.css'

const STEPS = ['Personal Info', 'Category', 'Describe Need', 'Amount', 'Documents', 'Review']

const CATEGORY_ICONS = {
  Food: Utensils,
  Education: BookOpen,
  Medical: HeartPulse,
  Housing: Home,
  Emergency: Siren,
  Clothing: Shirt,
  Other: Package
}

export default function CreateRequest() {
  const [step, setStep] = useState(0)
  const [files, setFiles] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(null)
  const toast = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    kebele: 'Kebele 05, Woreda 03',
    idNumber: 'WD-ADM-000247',
    category: '',
    title: '',
    description: '',
    amount: '',
    items: '',
    frequency: 'One-time'
  })

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const validateStep = () => {
    if (step === 0 && (!form.fullName.trim() || !form.phone.trim())) {
      return 'Full name and phone are required.'
    }
    if (step === 1 && !form.category) {
      return 'Please select a support category.'
    }
    if (step === 2 && form.description.trim().length < 20) {
      return 'Please describe your need in at least 20 characters.'
    }
    if (step === 3 && !form.amount && !form.items.trim()) {
      return 'Enter a requested amount or describe the items needed.'
    }
    if (step === 4 && files.length === 0) {
      return 'Please upload at least one supporting document.'
    }
    return ''
  }

  const next = () => {
    const err = validateStep()
    if (err) {
      toast.warning('Almost there', err)
      return
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }
  const back = () => setStep((s) => Math.max(s - 1, 0))

  const onFiles = (e) => {
    const selected = Array.from(e.target.files || [])
    setFiles((prev) => [...prev, ...selected.map((f) => f.name)].slice(0, 5))
  }

  const submit = async () => {
    setSubmitting(true)
    try {
      const created = await requestService.createRequest({
        category: form.category,
        title: form.title || `${form.category} Support Request`,
        description: form.description,
        amount: Number(form.amount) || 0,
        documents: files
      })
      setDone(created)
      toast.success('Request submitted', `${created.id} has been submitted for verification.`)
    } catch {
      toast.error('Submission failed', 'Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <>
        <DashHeading title="Request Submitted" />
        <div className="card" style={{ maxWidth: 560, margin: '0 auto', padding: 40, textAlign: 'center' }}>
          <div className="success-check">
            <CheckCircle2 />
          </div>
          <h2 className="mt-3">Request Submitted</h2>
          <p className="text-secondary mt-1">
            Your request <strong>{done.id}</strong> has been submitted. It will now pass through:
          </p>
          <div className="verify-chain mt-3">
            {['Kebele Verification', 'Woreda Review', 'City Approval', 'Published'].map((s, i) => (
              <div key={s} className="verify-chain-step">
                <span>{i + 1}</span>
                {s}
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2" style={{ justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={() => navigate('/beneficiary/support-status')}>
              Track Support Status
            </button>
            <button className="btn btn-ghost" onClick={() => navigate('/beneficiary/requests')}>
              My Requests
            </button>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <DashHeading title="Create Support Request" greeting="Tell us what you need. Your request will be verified before it is published." />

      <div className="card create-request-card">
        <div className="create-request-steps">
          <Stepper steps={STEPS} current={step} />
        </div>

        <div className="create-request-body">
          {step === 0 && (
            <div className="anim-fade-in">
              <h3 className="step-title">Personal Information</h3>
              <p className="text-small text-secondary mb-4">Please confirm the details associated with your beneficiary profile.</p>
              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="cr-name">Full Name <span className="req">*</span></label>
                  <div className="input-with-icon">
                    <User size={18} />
                    <input id="cr-name" className="form-control" placeholder="Full name" value={form.fullName} onChange={set('fullName')} />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="cr-phone">Phone <span className="req">*</span></label>
                  <div className="input-with-icon">
                    <Phone size={18} />
                    <input id="cr-phone" className="form-control" placeholder="+251 ..." value={form.phone} onChange={set('phone')} />
                  </div>
                </div>
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="cr-kebele">Kebele / Location</label>
                  <div className="input-with-icon">
                    <MapPin size={18} />
                    <input id="cr-kebele" className="form-control" value={form.kebele} onChange={set('kebele')} />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="cr-id">Beneficiary ID</label>
                  <div className="input-with-icon">
                    <BadgeCheck size={18} />
                    <input id="cr-id" className="form-control" value={form.idNumber} onChange={set('idNumber')} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="anim-fade-in">
              <h3 className="step-title">Support Category</h3>
              <p className="text-small text-secondary mb-4">Choose the category that best describes your need.</p>
              <div className="category-grid">
                {requestCategories.map((c) => {
                  const Icon = CATEGORY_ICONS[c]
                  return (
                    <button
                      key={c}
                      className={`category-card ${form.category === c ? 'selected' : ''}`}
                      onClick={() => setForm({ ...form, category: c })}
                      aria-pressed={form.category === c}
                    >
                      <span className="category-icon">
                        <Icon size={26} />
                      </span>
                      <strong>{c}</strong>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="anim-fade-in">
              <h3 className="step-title">Describe the Need</h3>
              <p className="text-small text-secondary mb-4">Share enough detail so the verification team can assess your request fairly.</p>
              <div className="form-group">
                <label htmlFor="cr-title">Request Title</label>
                <input id="cr-title" className="form-control" placeholder="e.g. Monthly Food Support for Family of Five" value={form.title} onChange={set('title')} />
              </div>
              <div className="form-group">
                <label htmlFor="cr-desc">Detailed Description <span className="req">*</span></label>
                <textarea id="cr-desc" className="form-control" placeholder="Explain your situation, family size, and what you are asking for..." value={form.description} onChange={set('description')} />
                <span className="form-hint">{form.description.length} / 20 minimum characters</span>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="anim-fade-in">
              <h3 className="step-title">Requested Support</h3>
              <p className="text-small text-secondary mb-4">Provide an estimated amount, or describe the items needed.</p>
              <div className="grid-2">
                <div className="form-group">
                  <label htmlFor="cr-amount">Estimated Amount (ETB)</label>
                  <input id="cr-amount" className="form-control" type="number" min="0" placeholder="e.g. 4500" value={form.amount} onChange={set('amount')} />
                </div>
                <div className="form-group">
                  <label htmlFor="cr-freq">Support Frequency</label>
                  <select id="cr-freq" className="form-select" value={form.frequency} onChange={set('frequency')}>
                    <option>One-time</option>
                    <option>Monthly</option>
                    <option>For a defined period</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="cr-items">Specific Items Needed (optional)</label>
                <input id="cr-items" className="form-control" placeholder="e.g. 50kg grain, 2 packs of cooking oil, school uniforms" value={form.items} onChange={set('items')} />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="anim-fade-in">
              <h3 className="step-title">Supporting Documents</h3>
              <p className="text-small text-secondary mb-4">Upload ID, kebele letter, medical reports or other documents that support your request.</p>
              <label className="upload-zone">
                <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={onFiles} />
                <Upload size={30} />
                <strong>Click to upload documents</strong>
                <span className="text-small text-secondary">PDF, JPG or PNG · up to 5 files</span>
              </label>
              {files.length > 0 && (
                <div className="uploaded-files mt-3">
                  {files.map((f) => (
                    <div key={f} className="uploaded-file">
                      <FileText size={17} />
                      <span className="flex-1">{f}</span>
                      <span className="badge badge-success">Uploaded</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="auth-note mt-3">
                <ShieldCheckIcon size={17} />
                <span className="text-small">
                  Documents are only used for verification and handled confidentially by the city administration.
                </span>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="anim-fade-in">
              <h3 className="step-title">Review and Submit</h3>
              <p className="text-small text-secondary mb-4">Check your details before submitting for verification.</p>
              <div className="summary-box">
                <div className="summary-row"><span>Name</span><strong>{form.fullName || '—'}</strong></div>
                <div className="summary-row"><span>Phone</span><strong>{form.phone || '—'}</strong></div>
                <div className="summary-row"><span>Kebele</span><strong>{form.kebele}</strong></div>
                <div className="summary-row"><span>Category</span><strong>{form.category || '—'}</strong></div>
                <div className="summary-row"><span>Title</span><strong>{form.title || '—'}</strong></div>
                <div className="summary-row"><span>Description</span><strong>{form.description || '—'}</strong></div>
                <div className="summary-row"><span>Estimated Amount</span><strong>{form.amount ? `ETB ${Number(form.amount).toLocaleString()}` : '—'}</strong></div>
                <div className="summary-row"><span>Items</span><strong>{form.items || '—'}</strong></div>
                <div className="summary-row"><span>Documents</span><strong>{files.length} uploaded</strong></div>
              </div>
              <label className="consent-row mt-3">
                <input type="checkbox" required />
                <span className="text-small text-secondary">
                  I confirm the information provided is true, and I understand my request will be verified by kebele, woreda and city administration before it can be published.
                </span>
              </label>
            </div>
          )}

          <div className="create-request-actions">
            {step > 0 && (
              <button className="btn btn-ghost" onClick={back}>
                <ChevronLeft size={18} /> Back
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button className="btn btn-primary flex-1" onClick={next}>
                Continue <ChevronRight size={18} />
              </button>
            ) : (
              <button className="btn btn-primary flex-1" onClick={submit} disabled={submitting}>
                {submitting ? (
                  <>
                    <span className="spinner" /> Submitting…
                  </>
                ) : (
                  <>
                    Submit for Verification <ChevronRight size={18} />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

function ShieldCheckIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
