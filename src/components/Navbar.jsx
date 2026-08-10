import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ChevronDown, LayoutDashboard, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'News', to: '/news' },
  { label: 'Contact', to: '/contact' }
]

const ROLE_HOME = {
  donor: '/donor/dashboard',
  beneficiary: '/beneficiary/dashboard',
  admin: '/admin/dashboard'
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setUserMenu(false)
  }, [location.pathname])

  useEffect(() => {
    const onDocClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setUserMenu(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleSignOut = async () => {
    setUserMenu(false)
    await signOut()
    navigate('/')
  }

  const roleHome = user ? ROLE_HOME[user.role] || '/' : '/'

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" aria-label="We Donate home">
          <img
            src="/images/adama logo.jpg"
            alt="We Donate Adama logo"
            className="navbar-logo-img"
            aria-hidden="false"
          />
          <span className="navbar-wordmark">
            WE <span>DONATE</span>
          </span>
        </Link>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          {user ? (
            <div className="user-menu-wrap" ref={menuRef}>
              <button
                className="user-chip"
                onClick={() => setUserMenu((v) => !v)}
                aria-expanded={userMenu}
                aria-haspopup="true"
              >
                <span className="avatar">{user.initials}</span>
                <span className="user-chip-name">{user.name.split(' ')[0]}</span>
                <ChevronDown size={15} />
              </button>
              {userMenu && (
                <div className="user-menu" role="menu">
                  <div className="user-menu-head">
                    <div className="font-semibold">{user.name}</div>
                    <div className="text-small text-secondary">{user.email}</div>
                    <span className="badge badge-secondary mt-1" style={{ textTransform: 'capitalize' }}>
                      {user.role}
                    </span>
                  </div>
                  <Link className="user-menu-item" to={roleHome}>
                    <LayoutDashboard size={16} /> My Dashboard
                  </Link>
                  <button className="user-menu-item" onClick={handleSignOut}>
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/signin" className="btn-link nav-signin hide-mobile">
                Sign In
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm nav-cta">
                Get Started
              </Link>
            </>
          )}
          <button
            className="navbar-burger"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {NAV_LINKS.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="mobile-actions">
          {user ? (
            <>
              <Link to={roleHome} className="btn btn-outline btn-block">
                My Dashboard
              </Link>
              <button className="btn btn-ghost btn-block" onClick={handleSignOut}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" className="btn btn-ghost btn-block">
                Sign In
              </Link>
              <Link to="/signup" className="btn btn-primary btn-block">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
