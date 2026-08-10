import { useState } from 'react'
import {
  MapPin, Mail, Phone, Clock, Building2, Send, Loader2, CheckCircle2
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { useToast } from '../context/ToastContext'
import './Contact.css'

const contactInfo = [
  { icon: Building2, title: 'Office', lines: ['Adama City Administration', 'Mayor’s Office, Oromia Region, Ethiopia'] },
  { icon: Mail, title: 'Email', lines: ['info@wedonate.et', 'support@wedonate.et'] },
  { icon: Phone, title: 'Phone', lines: ['+251 22 111 2233', '+251 91 234 5678'] },
  { icon: Clock, title: 'Working Hours', lines: ['Monday – Friday: 8:30 AM – 5:30 PM', 'Saturday: 9:00 AM – 1:00 PM'] }
]

export default function Contact() {
  const toast = useToast()
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value })
    setErrors((prev) => ({ ...prev, [k]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Full name is required.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = 'A valid email is required.'
    if (!form.subject.trim()) errs.subject = 'Please choose a subject.'
    if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters.'
    return errs
  }

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length) return
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 900))
    setSubmitting(false)
    setSent(true)
    toast.success('Message sent', 'Thank you for contacting We Donate. We will respond within 2 working days.')
  }

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Questions, partnership inquiries or volunteer opportunities — we would love to hear from you."
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div>
              <div className="contact-cards">
                {contactInfo.map((c) => (
                  <div key={c.title} className="contact-card card card-hover">
                    <span className="contact-card-icon">
                      <c.icon size={22} />
                    </span>
                    <div>
                      <h3>{c.title}</h3>
                      {c.lines.map((l, i) => (
                        <p key={i} className="text-small text-secondary">
                          {l}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="map-card">
                <div className="map-placeholder">
                  <MapPin size={44} className="map-pin" />
                  <div>
                    <strong>Adama City Administration</strong>
                    <p className="text-small text-secondary">Interactive map will load here</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card contact-form-card">
              {sent ? (
                <div className="text-center" style={{ padding: 32 }}>
                  <div className="success-check">
                    <CheckCircle2 />
                  </div>
                  <h3 className="mt-3">Message Sent</h3>
                  <p className="text-secondary mt-1">
                    Your message has been received. We will get back to you at{' '}
                    <strong>{form.email}</strong> within 2 working days.
                  </p>
                  <button className="btn btn-ghost mt-4" onClick={() => setSent(false)}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <h2 className="contact-form-title">Send a Message</h2>
                  <p className="text-small text-secondary mb-4">
                    Fields marked <span className="text-danger">*</span> are required.
                  </p>

                  <div className="grid-2">
                    <div className="form-group">
                      <label htmlFor="c-name">
                        Full Name <span className="req">*</span>
                      </label>
                      <input id="c-name" className="form-control" placeholder="Your full name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
                      {errors.name && <div className="form-error">{errors.name}</div>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="c-email">
                        Email <span className="req">*</span>
                      </label>
                      <input id="c-email" className="form-control" type="email" placeholder="you@example.et" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
                      {errors.email && <div className="form-error">{errors.email}</div>}
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label htmlFor="c-phone">Phone</label>
                      <input id="c-phone" className="form-control" placeholder="+251 ..." value={form.phone} onChange={set('phone')} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="c-subject">
                        Subject <span className="req">*</span>
                      </label>
                      <select id="c-subject" className="form-select" value={form.subject} onChange={set('subject')}>
                        <option value="">Select a subject</option>
                        <option>General Inquiry</option>
                        <option>Donation Support</option>
                        <option>Become a Partner</option>
                        <option>Volunteer</option>
                        <option>Beneficiary Support</option>
                        <option>Report an Issue</option>
                      </select>
                      {errors.subject && <div className="form-error">{errors.subject}</div>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="c-message">
                      Message <span className="req">*</span>
                    </label>
                    <textarea id="c-message" className="form-control" placeholder="How can we help?" value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
                    {errors.message && <div className="form-error">{errors.message}</div>}
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={submitting}>
                    {submitting ? (
                      <>
                        <Loader2 className="anim-pulse" size={18} /> Sending…
                      </>
                    ) : (
                      <>
                        <Send size={18} /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
