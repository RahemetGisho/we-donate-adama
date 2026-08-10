import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  X, Wallet, Package, HandHeart, Check, ChevronLeft, ChevronRight,
  BadgeCheck, User, CreditCard, Smartphone, Building2, CheckCircle2, Download, ArrowRight
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { donationService } from '../services'

const TYPES = [
  { key: 'Money', icon: Wallet, desc: 'Contribute funds securely' },
  { key: 'Physical Item', icon: Package, desc: 'Donate goods and supplies' },
  { key: 'Service', icon: HandHeart, desc: 'Offer your skills or time' }
]

const AMOUNTS = [100, 500, 1000, 5000]

const METHODS = [
  { key: 'Telebirr', icon: Smartphone, desc: 'Pay via mobile money' },
  { key: 'Bank Transfer', icon: Building2, desc: 'Direct bank transfer' },
  { key: 'Card Payment', icon: CreditCard, desc: 'Debit / credit card' }
]

export default function DonationModal({ project, onClose }) {
  const { user } = useAuth()
  const toast = useToast()
  const [step, setStep] = useState(1)
  const [type, setType] = useState('Money')
  const [amount, setAmount] = useState(1000)
  const [customAmount, setCustomAmount] = useState('')
  const [method, setMethod] = useState('Telebirr')
  const [donor, setDonor] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const effectiveAmount = customAmount ? Number(customAmount) : amount
  const totalSteps = 4

  const next = () => setStep((s) => Math.min(s + 1, totalSteps))
  const back = () => setStep((s) => Math.max(s - 1, 1))

  const canContinue = () => {
    if (step === 1) return !!type
    if (step === 2) {
      if (type === 'Money') return effectiveAmount >= 50
      return true
    }
    if (step === 3) {
      if (!donor.name.trim()) return false
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(donor.email)) return false
      return true
    }
    return true
  }

  const confirm = async () => {
    setSubmitting(true)
    try {
      const donation = await donationService.createDonation({
        projectId: project.id,
        amount: effectiveAmount,
        donorName: donor.name || 'Anonymous',
        method,
        type
      })
      setSuccess(donation)
      toast.success('Donation Successful', `Thank you for supporting ${project.title}.`)
    } catch {
      toast.error('Something went wrong', 'Please try your donation again.')
    } finally {
      setSubmitting(false)
    }
  }

  const title = success
    ? 'Donation Confirmed'
    : step === 1
      ? 'Choose Donation Type'
      : step === 2
        ? 'Select Your Contribution'
        : step === 3
          ? 'Donor Information'
          : 'Confirm Your Donation'

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{title}</h3>
            <div className="text-small text-secondary">{project.title}</div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close dialog">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {success ? (
            <div className="donation-success">
              <div className="success-check">
                <CheckCircle2 />
              </div>
              <h3 className="text-center">Donation Successful</h3>
              <p className="text-center text-secondary mt-1">
                Thank you for supporting <strong>{project.title}</strong>. Your contribution
                will be tracked through to distribution.
              </p>
              <div className="summary-box mt-4">
                <div className="summary-row">
                  <span>Donation ID</span>
                  <strong>{success.id}</strong>
                </div>
                <div className="summary-row">
                  <span>Amount</span>
                  <strong>
                    {type === 'Money' ? `ETB ${success.amount.toLocaleString()}` : success.amount}
                  </strong>
                </div>
                <div className="summary-row">
                  <span>Method</span>
                  <strong>{success.method}</strong>
                </div>
                <div className="summary-row">
                  <span>Date</span>
                  <strong>{success.date}</strong>
                </div>
              </div>
              <div className="mt-4 flex gap-2" style={{ flexWrap: 'wrap' }}>
                <Link to="/donor/donations" className="btn btn-primary flex-1" onClick={onClose}>
                  View My Donations
                </Link>
                <button className="btn btn-ghost flex-1" onClick={onClose}>
                  <Download size={16} /> Download Receipt
                </button>
              </div>
              <button className="btn-link mt-3" onClick={onClose} style={{ width: '100%', justifyContent: 'center' }}>
                Continue Browsing <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <>
              {!success && (
                <div className="stepper mb-4" aria-label={`Step ${step} of ${totalSteps}`}>
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className={`stepper-item ${n === step ? 'active' : ''} ${n < step ? 'done' : ''}`}>
                      <span className="stepper-dot">{n < step ? <Check size={14} /> : n}</span>
                    </div>
                  ))}
                </div>
              )}

              {step === 1 && (
                <div className="donation-types">
                  {TYPES.map((t) => (
                    <button
                      key={t.key}
                      className={`donation-type ${type === t.key ? 'selected' : ''}`}
                      onClick={() => setType(t.key)}
                      aria-pressed={type === t.key}
                    >
                      <span className="donation-type-icon">
                        <t.icon size={24} />
                      </span>
                      <span className="font-semibold">{t.key}</span>
                      <span className="text-small text-secondary">{t.desc}</span>
                    </button>
                  ))}
                </div>
              )}

              {step === 2 && type === 'Money' && (
                <div>
                  <div className="amount-grid">
                    {AMOUNTS.map((a) => (
                      <button
                        key={a}
                        className={`amount-chip ${effectiveAmount === a && !customAmount ? 'selected' : ''}`}
                        onClick={() => {
                          setAmount(a)
                          setCustomAmount('')
                        }}
                      >
                        ETB {a.toLocaleString()}
                      </button>
                    ))}
                    <button
                      className={`amount-chip custom ${customAmount ? 'selected' : ''}`}
                      onClick={() => setCustomAmount('1000')}
                    >
                      Custom
                    </button>
                  </div>
                  <div className="form-group mt-3">
                    <label htmlFor="donation-amount">Custom Amount (ETB)</label>
                    <input
                      id="donation-amount"
                      className="form-control"
                      type="number"
                      min="50"
                      placeholder="Enter any amount from ETB 50"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                    />
                  </div>
                  <p className="text-small text-secondary flex align-center gap-1">
                    <BadgeCheck size={15} className="text-success" /> 100% of your donation goes toward verified project needs.
                  </p>
                </div>
              )}

              {step === 2 && type === 'Physical Item' && (
                <div className="form-group">
                  <label htmlFor="item-description">What items would you like to donate?</label>
                  <textarea
                    id="item-description"
                    className="form-control"
                    placeholder="Describe the items, quantity, and condition (e.g. 20 exercise book packs, new)" 
                  />
                  <p className="form-hint">Our team will contact you to arrange collection and verify the items meet project needs.</p>
                </div>
              )}

              {step === 2 && type === 'Service' && (
                <div className="form-group">
                  <label htmlFor="service-description">What service can you offer?</label>
                  <textarea
                    id="service-description"
                    className="form-control"
                    placeholder="e.g. Free tutoring, medical consultation, accounting support, transportation"
                  />
                  <p className="form-hint">We will match your service with verified project needs in the community.</p>
                </div>
              )}

              {step === 3 && (
                <div>
                  <div className="form-group">
                    <label htmlFor="donor-name">
                      Full Name <span className="req">*</span>
                    </label>
                    <div className="input-with-icon">
                      <User size={18} />
                      <input
                        id="donor-name"
                        className="form-control"
                        placeholder="Your full name"
                        value={donor.name}
                        onChange={(e) => setDonor({ ...donor, name: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="donor-email">
                      Email Address <span className="req">*</span>
                    </label>
                    <input
                      id="donor-email"
                      className="form-control"
                      type="email"
                      placeholder="you@example.et"
                      value={donor.email}
                      onChange={(e) => setDonor({ ...donor, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="donor-phone">Phone Number</label>
                    <input
                      id="donor-phone"
                      className="form-control"
                      placeholder="+251 ..."
                      value={donor.phone}
                      onChange={(e) => setDonor({ ...donor, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Payment Method</label>
                    <div className="method-grid">
                      {METHODS.map((m) => (
                        <button
                          key={m.key}
                          className={`method-chip ${method === m.key ? 'selected' : ''}`}
                          onClick={() => setMethod(m.key)}
                          aria-pressed={method === m.key}
                        >
                          <m.icon size={18} />
                          {m.key}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <div className="summary-box">
                    <div className="summary-row">
                      <span>Project</span>
                      <strong>{project.title}</strong>
                    </div>
                    <div className="summary-row">
                      <span>Donation Type</span>
                      <strong>{type}</strong>
                    </div>
                    <div className="summary-row">
                      <span>
                        {type === 'Money' ? 'Amount' : 'Contribution'}
                      </span>
                      <strong>{type === 'Money' ? `ETB ${effectiveAmount.toLocaleString()}` : 'To be arranged'}</strong>
                    </div>
                    <div className="summary-row">
                      <span>Donor</span>
                      <strong>{donor.name || 'Anonymous'}</strong>
                    </div>
                    <div className="summary-row">
                      <span>Payment Method</span>
                      <strong>{type === 'Money' ? method : '—'}</strong>
                    </div>
                  </div>
                  <label className="consent-row mt-3">
                    <input type="checkbox" defaultChecked />
                    <span className="text-small text-secondary">
                      I understand this donation will be tracked, and a receipt will be issued.
                    </span>
                  </label>
                </div>
              )}

              <div className="modal-actions mt-4">
                {step > 1 && (
                  <button className="btn btn-ghost" onClick={back}>
                    <ChevronLeft size={18} /> Back
                  </button>
                )}
                {step < totalSteps ? (
                  <button className="btn btn-primary flex-1" onClick={next} disabled={!canContinue()}>
                    Continue <ChevronRight size={18} />
                  </button>
                ) : (
                  <button className="btn btn-primary flex-1" onClick={confirm} disabled={submitting}>
                    {submitting ? (
                      <>
                        <span className="spinner" /> Processing…
                      </>
                    ) : (
                      <>
                        <Check size={18} /> Confirm Donation
                      </>
                    )}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
