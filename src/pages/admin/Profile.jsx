import { useState } from 'react'
import { BadgeCheck, Save, Camera, Mail, Phone, ShieldCheck } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { DashHeading, Panel } from '../portalShared'

export default function AdminProfile() {
  const toast = useToast()
  const [form, setForm] = useState({
    name: 'Administrator',
    email: 'admin@wedonate.et',
    phone: '+251 93 456 7890',
    title: 'Program Administrator',
    department: 'Community Services Office'
  })

  const submit = (e) => {
    e.preventDefault()
    toast.success('Profile updated', 'Administrator profile saved.')
  }

  return (
    <>
      <DashHeading title="Profile" greeting="Administrator account details." />

      <div className="dash-grid-2">
        <Panel title="Administrator Information">
          <form onSubmit={submit}>
            <div className="profile-avatar-block">
              <span className="avatar avatar-lg" style={{ width: 72, height: 72, fontSize: '1.6rem' }}>
                AD
              </span>
              <div>
                <div className="font-semibold">Administrator</div>
                <span className="badge badge-primary mt-1">
                  <ShieldCheck size={13} /> System Administrator
                </span>
                <button type="button" className="btn btn-ghost btn-sm mt-1" onClick={() => toast.info('Upload', 'Photo upload is coming soon.')}>
                  <Camera size={15} /> Change Photo
                </button>
              </div>
            </div>

            <div className="grid-2 mt-4">
              <div className="form-group">
                <label htmlFor="ap-name">Full Name</label>
                <input id="ap-name" className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="ap-email">Email</label>
                <input id="ap-email" className="form-control" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label htmlFor="ap-phone">Phone</label>
                <input id="ap-phone" className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="ap-title">Role Title</label>
                <input id="ap-title" className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="ap-dept">Department</label>
              <input id="ap-dept" className="form-control" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
            </div>
            <button className="btn btn-primary" type="submit">
              <Save size={17} /> Save Changes
            </button>
          </form>
        </Panel>

        <Panel title="Account Details">
          <div className="profile-meta">
            <div>
              <Mail size={17} />
              <span>Email</span>
              <strong>{form.email}</strong>
            </div>
            <div>
              <Phone size={17} />
              <span>Phone</span>
              <strong>{form.phone}</strong>
            </div>
            <div>
              <BadgeCheck size={17} />
              <span>Access Level</span>
              <strong>Full Administrative</strong>
            </div>
          </div>
          <div className="auth-note mt-4">
            <ShieldCheck size={17} />
            <span className="text-small">
              All administrative actions are recorded in the audit log for accountability.
            </span>
          </div>
        </Panel>
      </div>
    </>
  )
}
