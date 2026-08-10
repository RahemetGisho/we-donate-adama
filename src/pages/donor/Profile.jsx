import { useState } from 'react'
import { BadgeCheck, Camera, Save, Mail, Phone, MapPin, CalendarDays } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { DashHeading, Panel } from '../portalShared'

export default function DonorProfile() {
  const { user } = useAuth()
  const toast = useToast()
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
    organization: '',
    bio: 'Passionate about supporting education and health projects in my community.'
  })

  const submit = (e) => {
    e.preventDefault()
    toast.success('Profile updated', 'Your profile information has been saved.')
  }

  return (
    <>
      <DashHeading title="Profile" greeting="Manage your personal information." />

      <div className="dash-grid-2">
        <Panel title="Personal Information" subtitle="This information appears on your receipts.">
          <form onSubmit={submit}>
            <div className="profile-avatar-block">
              <span className="avatar avatar-lg" style={{ width: 72, height: 72, fontSize: '1.6rem' }}>
                {user?.initials}
              </span>
              <div>
                <div className="font-semibold">{user?.name}</div>
                <span className="badge badge-success mt-1">
                  <BadgeCheck size={13} /> Verified Donor
                </span>
                <button type="button" className="btn btn-ghost btn-sm mt-1" onClick={() => toast.info('Upload', 'Photo upload is coming soon.')}>
                  <Camera size={15} /> Change Photo
                </button>
              </div>
            </div>

            <div className="grid-2 mt-4">
              <div className="form-group">
                <label htmlFor="dp-name">Full Name</label>
                <input id="dp-name" className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="dp-email">Email</label>
                <input id="dp-email" className="form-control" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label htmlFor="dp-phone">Phone</label>
                <input id="dp-phone" className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="dp-location">Location</label>
                <input id="dp-location" className="form-control" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="dp-org">Organization (optional)</label>
              <input id="dp-org" className="form-control" placeholder="Company or organization" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} />
            </div>
            <div className="form-group">
              <label htmlFor="dp-bio">About Me</label>
              <textarea id="dp-bio" className="form-control" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
            </div>
            <button className="btn btn-primary" type="submit">
              <Save size={17} /> Save Changes
            </button>
          </form>
        </Panel>

        <div className="flex flex-col gap-6">
          <Panel title="Account Details">
            <div className="profile-meta">
              <div>
                <Mail size={17} />
                <span>Email</span>
                <strong>{user?.email}</strong>
              </div>
              <div>
                <Phone size={17} />
                <span>Phone</span>
                <strong>{user?.phone || 'Not provided'}</strong>
              </div>
              <div>
                <MapPin size={17} />
                <span>Location</span>
                <strong>{user?.location || 'Adama'}</strong>
              </div>
              <div>
                <CalendarDays size={17} />
                <span>Member Since</span>
                <strong>{user?.joined || '2026'}</strong>
              </div>
            </div>
          </Panel>

          <Panel title="Donor Badge" subtitle="Your verified donor status">
            <div className="donor-badge-card">
              <span className="badge badge-success">
                <BadgeCheck size={14} /> Verified Donor
              </span>
              <p className="text-small text-secondary mt-2">
                Verified donors receive priority receipts, impact summaries and early access to new projects.
              </p>
            </div>
          </Panel>
        </div>
      </div>
    </>
  )
}
