import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Bell, CheckCheck, X } from 'lucide-react'
import { notifications as mockNotifs } from '../data/donorData'

const TYPE_ICON = { success: 'success', info: 'info', warning: 'warning' }

export default function NotificationBell({ items = mockNotifs }) {
  const [open, setOpen] = useState(false)
  const [list, setList] = useState(items)
  const ref = useRef(null)
  const unread = list.filter((n) => !n.read).length

  useEffect(() => {
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const markAllRead = () => setList((l) => l.map((n) => ({ ...n, read: true })))

  return (
    <div className="bell-wrap" ref={ref}>
      <button
        className={`icon-btn bell-btn ${unread ? 'has-unread' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
        aria-expanded={open}
      >
        <Bell size={20} />
        {unread > 0 && <span className="bell-dot">{unread}</span>}
      </button>

      {open && (
        <div className="bell-panel">
          <div className="bell-head">
            <strong>Notifications</strong>
            <button className="btn-link text-small" onClick={markAllRead}>
              <CheckCheck size={15} /> Mark all read
            </button>
          </div>
          <div className="bell-list">
            {list.length === 0 ? (
              <div className="empty-state" style={{ padding: 32 }}>
                <p>You are all caught up.</p>
              </div>
            ) : (
              list.map((n) => (
                <div key={n.id} className={`bell-item ${n.read ? '' : 'unread'}`}>
                  <span className={`bell-dot-indicator ${TYPE_ICON[n.type] || 'info'}`} />
                  <div className="flex-1">
                    <div className="font-semibold text-small">{n.title}</div>
                    <p className="text-small text-secondary">{n.text}</p>
                    <span className="text-small" style={{ color: '#94A3B8' }}>
                      {n.time}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="bell-foot">
            <Link to="/donor/notifications" onClick={() => setOpen(false)}>
              View all notifications
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export function BellIconButton({ onClick, count }) {
  return (
    <button
      className={`icon-btn bell-btn ${count ? 'has-unread' : ''}`}
      onClick={onClick}
      aria-label="Notifications"
    >
      <Bell size={20} />
      {count > 0 && <span className="bell-dot">{count}</span>}
    </button>
  )
}

export function NotificationList({ items = [] }) {
  return (
    <div>
      {items.length === 0 ? (
        <div className="empty-state card">
          <span className="empty-icon">
            <Bell size={32} />
          </span>
          <h3>No notifications</h3>
          <p>You will see updates about donations, requests and projects here.</p>
        </div>
      ) : (
        <div className="card notification-list">
          {items.map((n) => (
            <div key={n.id} className={`notification-item ${n.read ? '' : 'unread'}`}>
              <span className="notification-icon">
                <span className={`bell-dot-indicator ${TYPE_ICON[n.type] || 'info'}`} />
              </span>
              <div className="flex-1">
                <div className="flex align-center justify-between gap-2">
                  <strong>{n.title}</strong>
                  <span className="text-small" style={{ color: '#94A3B8' }}>
                    {n.time}
                  </span>
                </div>
                <p className="text-small text-secondary mt-1">{n.text}</p>
              </div>
              <button className="icon-btn" style={{ width: 30, height: 30 }} aria-label="Dismiss">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
