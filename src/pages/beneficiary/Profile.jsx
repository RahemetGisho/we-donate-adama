import { useState } from 'react'
import { BadgeCheck, Save, Camera, MapPin, Phone, FileText } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { DashHeading, Panel } from '../portalShared'

export default function BeneficiaryProfile() {
  const toast = useToast()
  const [form, setForm] = useState({
    name: 'Sara Tadesse',
    phone: '+251 92 345 6789',
    kebele: 'Kebele 05, Woreda 03',
    idNumber: 'WD-ADM-000247',
    household: '5 members',
    bio: 'Mother of two, currently working with the kebele office on food support.'
  })

  const submit = (e) => {
    e.preventDefault()
    toast.success('Profile updated', 'Your beneficiary profile has been saved.')
  }

  return (
    <>
      <DashHeading title="Profile" greeting="Your verified beneficiary information." />

      <div className="dash-grid-2">
        <Panel title="Personal Information">
          <form onSubmit={submit}>
            <div className="profile-avatar-block">
              <span className="avatar avatar-lg" style={{ width: 72, height: 72, fontSize: '1.6rem' }}>
                ST
              </span>
              <div>
                <div className="font-semibold">Sara Tadesse</div>
                <span className="badge badge-success mt-1">
                  <BadgeCheck size={13} /> Verified Beneficiary
                </span>
                <button type="button" className="btn btn-ghost btn-sm mt-1" onClick={() => toast.info('Upload', 'Photo upload is coming soon.')}>
                  <Camera size={15} /> Change Photo
                </button>
              </div>
            </div>

            <div className="grid-2 mt-4">
              <div className="form-group">
                <label htmlFor="bp-name">Full Name</label>
                <input id="bp-name" className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="bp-phone">Phone</label>
                <input id="bp-phone" className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label htmlFor="bp-kebele">Kebele / Woreda</label>
                <input id="bp-kebele" className="form-control" value={form.kebele} onChange={(e) => setForm({ ...form, kebele: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="bp-household">Household Size</label>
                <input id="bp-household" className="form-control" value={form.household} onChange={(e) => setForm({ ...form, household: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="bp-bio">About Me</label>
              <textarea id="bp-bio" className="form-control" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
            </div>
            <button className="btn btn-primary" type="submit">
              <Save size={17} /> Save Changes
            </button>
          </form>
        </Panel>

        <div className="flex flex-col gap-6">
          <Panel title="Verification Status">
            <div className="verification-status">
              <div className="vs-step done">
                <span><CheckDot /></span>
                <div>
                  <strong>Kebele Verified</strong>
                  <p className="text-small text-secondary">Verified on February 8, 2026</p>
                </div>
              </div>
              <div className="vs-step done">
                <span><CheckDot /></span>
                <div>
                  <strong>Woreda Reviewed</strong>
                  <p className="text-small text-secondary">Reviewed on February 9, 2026</p>
                </div>
              </div>
              <div className="vs-step done">
                <span><CheckDot /></span>
                <div>
                  <strong>City Approved</strong>
                  <p className="text-small text-secondary">Approved on February 10, 2026</p>
                </div>
              </div>
              <div className="vs-step">
                <span><CheckDot /></span>
                <div>
                  <strong>Beneficiary ID: {form.idNumber}</strong>
                  <p className="text-small text-secondary">Your verified ID for all requests</p>
                </div>
              </div>
            </div>
          </Panel>

          <Panel title="Account Details">
            <div className="profile-meta">
              <div>
                <Phone size={17} />
                <span>Phone</span>
                <strong>{form.phone}</strong>
              </div>
              <div>
                <MapPin size={17} />
                <span>Kebele</span>
                <strong>{form.kebele}</strong>
              </div>
              <div>
                <FileText size={17} />
                <span>Beneficiary ID</span>
                <strong>{form.idNumber}</strong>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </>
  )
}

function CheckDot() {
  return <BadgeCheck size={18} />
}
