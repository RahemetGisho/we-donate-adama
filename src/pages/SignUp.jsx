import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  HeartHandshake, Heart, Users, ArrowLeft, ArrowRight, ShieldCheck,
  User, Mail, Lock, Phone, MapPin, CheckCircle2
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import './Auth.css'

const ROLES = [
  {
    key: 'donor',
    icon: Heart,
    title: 'Donor',
    desc: 'I want to support verified community needs.',
    points: ['Browse verified projects', 'Donate securely', 'Track your impact', 'Download receipts']
  },
  {
    key: 'beneficiary',
    icon: Users,
    title: 'Beneficiary',
    desc: 'I need community support.',
    points: ['Create support requests', 'Track verification status', 'Receive approved support', 'Get notified at each step']
  }
]

const ROLE_HOME = { donor: '/donor/dashboard', beneficiary: '/beneficiary/dashboard' }

export default function SignUp() {
  const [role, setRole] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', location: '', kebele: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { signUp } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value })
    setErrors((prev) => ({ ...prev, [k]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Full name is required.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = 'A valid email is required.'
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters.'
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match.'
    return errs
  }

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length) return
    setLoading(true)
    try {
      const user = await signUp({ role, ...form })
      toast.success('Account created', `Welcome to We Donate, ${user.name}!`)
      navigate(ROLE_HOME[role], { replace: true })
    } catch (err) {
      toast.error('Sign up failed', err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-split">
      <div className="auth-brand-panel">
        <div className="auth-brand-blob" aria-hidden="true" />
        <Link to="/" className="auth-brand-logo">
          <span className="navbar-logo">
            <HeartHandshake size={22} />
          </span>
          <span>
            WE <em>DONATE</em>
          </span>
        </Link>
        <div className="auth-brand-content">
          <span className="auth-quote-mark">“</span>
          <blockquote>Small acts. Greater impact. Stronger communities.</blockquote>
          <p>Join hundreds of people making Adama a better place.</p>
        </div>
        <div className="auth-brand-footer">
          <ShieldCheck size={18} />
          Your information is protected and only used to manage your support activities.
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-wrap">
          {!role ? (
            <>
              <button className="btn-link mb-3" onClick={() => navigate('/')}>
                <ArrowLeft size={16} /> Back to Home
              </button>
              <h1>Create Your Account</h1>
              <p className="auth-sub">Choose how you would like to join We Donate.</p>

              <div className="role-cards">
                {ROLES.map((r) => (
                  <button key={r.key} className="role-card" onClick={() => setRole(r.key)}>
                    <span className={`role-card-icon ${r.key}`}>
                      <r.icon size={28} />
                    </span>
                    <h3>{r.title}</h3>
                    <p>{r.desc}</p>
                    <ul>
                      {r.points.map((p) => (
                        <li key={p}>
                          <CheckCircle2 size={15} /> {p}
                        </li>
                      ))}
                    </ul>
                    <span className="btn btn-outline mt-3" style={{ pointerEvents: 'none' }}>
                      Register as {r.title} <ArrowRight size={16} />
                    </span>
                  </button>
                ))}
              </div>

              <p className="auth-switch">
                Already have an account? <Link to="/signin">Sign In</Link>
              </p>
            </>
          ) : (
            <>
              <button className="btn-link mb-3" onClick={() => setRole(null)}>
                <ArrowLeft size={16} /> Change role
              </button>
              <div className="role-selected">
                <span className={`role-card-icon ${role}`}>
                  {role === 'donor' ? <Heart size={20} /> : <Users size={20} />}
                </span>
                <div>
                  <h1 style={{ fontSize: '1.5rem' }}>Register as {role === 'donor' ? 'Donor' : 'Beneficiary'}</h1>
                  <p className="auth-sub" style={{ marginTop: 2 }}>
                    {role === 'donor'
                      ? 'Support verified community needs across Adama.'
                      : 'Submit verified requests for community support.'}
                  </p>
                </div>
              </div>

              <form onSubmit={submit} noValidate>
                <div className="grid-2">
                  <div className="form-group">
                    <label htmlFor="u-name">
                      Full Name <span className="req">*</span>
                    </label>
                    <div className="input-with-icon">
                      <User size={18} />
                      <input id="u-name" className="form-control" placeholder="Full name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
                    </div>
                    {errors.name && <div className="form-error">{errors.name}</div>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="u-email">
                      Email <span className="req">*</span>
                    </label>
                    <div className="input-with-icon">
                      <Mail size={18} />
                      <input id="u-email" className="form-control" type="email" placeholder="you@example.et" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
                    </div>
                    {errors.email && <div className="form-error">{errors.email}</div>}
                  </div>
                </div>

                <div className="grid-2">
                  <div className="form-group">
                    <label htmlFor="u-phone">Phone</label>
                    <div className="input-with-icon">
                      <Phone size={18} />
                      <input id="u-phone" className="form-control" placeholder="+251 ..." value={form.phone} onChange={set('phone')} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="u-location">
                      Location / Kebele <span className="req">*</span>
                    </label>
                    <div className="input-with-icon">
                      <MapPin size={18} />
                      <input id="u-location" className="form-control" placeholder={role === 'beneficiary' ? 'e.g. Woreda 03, Kebele 05' : 'e.g. Adama'} value={form.location} onChange={set('location')} />
                    </div>
                  </div>
                </div>

                <div className="grid-2">
                  <div className="form-group">
                    <label htmlFor="u-password">
                      Password <span className="req">*</span>
                    </label>
                    <div className="input-with-icon">
                      <Lock size={18} />
                      <input id="u-password" className="form-control" type="password" placeholder="Min 6 characters" value={form.password} onChange={set('password')} aria-invalid={!!errors.password} />
                    </div>
                    {errors.password && <div className="form-error">{errors.password}</div>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="u-confirm">
                      Confirm Password <span className="req">*</span>
                    </label>
                    <div className="input-with-icon">
                      <Lock size={18} />
                      <input id="u-confirm" className="form-control" type="password" placeholder="Re-enter password" value={form.confirm} onChange={set('confirm')} aria-invalid={!!errors.confirm} />
                    </div>
                    {errors.confirm && <div className="form-error">{errors.confirm}</div>}
                  </div>
                </div>

                <div className="auth-note">
                  <ShieldCheck size={17} />
                  <span className="text-small">
                    {role === 'beneficiary'
                      ? 'Your request will pass kebele verification, woreda review and city approval before being published.'
                      : 'Your donations are tracked and receipts are issued automatically.'}
                  </span>
                </div>

                <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>
                  {loading ? (
                    <>
                      <span className="spinner" /> Creating account…
                    </>
                  ) : (
                    <>
                      Create Account <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              <p className="auth-switch">
                Already have an account? <Link to="/signin">Sign In</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
