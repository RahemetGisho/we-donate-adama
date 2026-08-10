import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  HeartHandshake, Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Info
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import './Auth.css'

const ROLE_HOME = { donor: '/donor/dashboard', beneficiary: '/beneficiary/dashboard', admin: '/admin/dashboard' }

const DEMO = [
  { label: 'Donor', email: 'donor@wedonate.et', password: 'donor123' },
  { label: 'Beneficiary', email: 'beneficiary@wedonate.et', password: 'benef123' },
  { label: 'Admin', email: 'admin@wedonate.et', password: 'admin123' }
]

export default function SignIn() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) {
      setError('Please enter your email and password.')
      return
    }
    setLoading(true)
    try {
      const user = await signIn(form)
      toast.success('Welcome back', `Signed in as ${user.name}.`)
      const from = location.state?.from
      navigate(from && from !== '/signin' ? from : ROLE_HOME[user.role] || '/', { replace: true })
    } catch (err) {
      setError(err.message || 'Sign in failed.')
    } finally {
      setLoading(false)
    }
  }

  const fill = (demo) => {
    setForm({ email: demo.email, password: demo.password })
    setError('')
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
          <p>Adama City Administration · Community Support Platform</p>
        </div>
        <div className="auth-brand-footer">
          <ShieldCheck size={18} />
          Every project is verified before it reaches the public marketplace.
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-wrap">
          <h1>Welcome Back</h1>
          <p className="auth-sub">Sign in to your We Donate account to continue.</p>

          <form onSubmit={submit} noValidate>
            <div className="form-group">
              <label htmlFor="s-email">Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} />
                <input
                  id="s-email"
                  className="form-control"
                  type="email"
                  placeholder="you@example.et"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="s-password">Password</label>
              <div className="input-with-icon">
                <Lock size={18} />
                <input
                  id="s-password"
                  className="form-control"
                  type={show ? 'text' : 'password'}
                  placeholder="Your password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="auth-pw-toggle"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? 'Hide password' : 'Show password'}
                >
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="auth-error" role="alert">
                <Info size={17} /> {error}
              </div>
            )}

            <div className="auth-options">
              <label className="consent-row">
                <input type="checkbox" defaultChecked />
                <span className="text-small">Remember me</span>
              </label>
              <button type="button" className="btn-link text-small">
                Forgot Password?
              </button>
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" /> Signing in…
                </>
              ) : (
                <>
                  Sign In <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="demo-accounts">
            <div className="demo-accounts-label">
              <Info size={14} /> Demo accounts — tap to fill
            </div>
            <div className="demo-accounts-grid">
              {DEMO.map((d) => (
                <button key={d.label} className="demo-account" onClick={() => fill(d)}>
                  <strong>{d.label}</strong>
                  <span className="text-small">{d.email}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="auth-switch">
            Don’t have an account? <Link to="/signup">Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
