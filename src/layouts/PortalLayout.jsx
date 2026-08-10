import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { HeartHandshake, Menu, X, LogOut, ChevronDown, Search } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import NotificationBell from '../components/NotificationBell'
import './PortalLayout.css'

export default function PortalLayout({ sections, roleLabel, accent = 'donor', children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [search, setSearch] = useState('')
  const { user, signOut } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  const handleSearch = (e) => {
    e.preventDefault()
    toast.info('Search', `Searching for "${search}" — results coming soon.`)
    setSearch('')
  }

  const handleSignOut = async () => {
    await signOut()
    toast.success('Signed out', 'You have been signed out of your account.')
    navigate('/')
  }

  return (
    <div className={`portal portal-${accent}`}>
      <button
        className={`sidebar-scrim ${sidebarOpen ? 'show' : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-label="Close sidebar"
      />

      <aside className={`portal-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-head">
          <Link to="/" className="sidebar-brand">
            <span className="navbar-logo">
              <HeartHandshake size={22} />
            </span>
            <span className="navbar-wordmark">
              WE <span>DONATE</span>
            </span>
          </Link>
          <button className="navbar-burger" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Dashboard navigation">
          {sections.map((group, gi) => (
            <div key={gi} className="sidebar-group">
              {group.label && <div className="sidebar-group-label">{group.label}</div>}
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <item.icon size={19} />
                  <span>{item.label}</span>
                  {item.badge > 0 && <span className="sidebar-badge">{item.badge}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-foot">
          <div className="sidebar-user">
            <span className="avatar">{user?.initials}</span>
            <div className="sidebar-user-info">
              <strong className="text-small">{user?.name}</strong>
              <span className="text-small" style={{ color: '#94A3B8', textTransform: 'capitalize' }}>
                {user?.role}
              </span>
            </div>
          </div>
          <button className="sidebar-signout" onClick={handleSignOut}>
            <LogOut size={17} /> Sign Out
          </button>
        </div>
      </aside>

      <div className="portal-main">
        <header className="portal-topbar">
          <button
            className="navbar-burger sidebar-toggle"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={22} />
          </button>

          <form className="portal-search" onSubmit={handleSearch} role="search">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${roleLabel} area…`}
              aria-label="Search"
            />
          </form>

          <div className="topbar-actions">
            <NotificationBell />
            <div className="topbar-user">
              <span className="avatar">{user?.initials}</span>
              <div className="hide-mobile">
                <div className="text-small font-semibold">{user?.name}</div>
                <div className="text-small" style={{ color: '#94A3B8' }}>
                  {roleLabel}
                </div>
              </div>
              <ChevronDown size={16} style={{ color: '#94A3B8' }} />
            </div>
          </div>
        </header>

        <main className="portal-content">{children}</main>
      </div>
    </div>
  )
}
