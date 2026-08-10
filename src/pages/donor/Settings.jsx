import { useState } from 'react'
import { Save, Bell, Shield } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { DashHeading, Panel } from '../portalShared'

function Toggle({ label, desc, onChange }) {
  const [on, setOn] = useState(true)
  return (
    <div className="toggle-row">
      <div className="flex-1">
        <div className="font-semibold text-small">{label}</div>
        <p className="text-small text-secondary">{desc}</p>
      </div>
      <button
        role="switch"
        aria-checked={on}
        aria-label={label}
        className={`toggle ${on ? 'on' : ''}`}
        onClick={() => {
          setOn(!on)
          onChange?.(!on)
        }}
      >
        <span />
      </button>
    </div>
  )
}

export default function DonorSettings() {
  const toast = useToast()

  return (
    <>
      <DashHeading title="Settings" greeting="Manage notifications, privacy and preferences." />

      <div className="dash-grid-2">
        <Panel title="Notifications" subtitle="Choose what you want to hear about.">
          <Toggle label="Donation confirmations" desc="When a donation is processed successfully" />
          <Toggle label="Project updates" desc="New updates on projects you have supported" />
          <Toggle label="Impact summaries" desc="Monthly reports on your contribution impact" />
          <Toggle label="Receipt reminders" desc="Reminders to download tax receipts" />
          <button className="btn btn-primary mt-4" onClick={() => toast.success('Saved', 'Notification preferences saved.')}>
            <Save size={16} /> Save Preferences
          </button>
        </Panel>

        <div className="flex flex-col gap-6">
          <Panel title="Privacy" subtitle="Control your visibility">
            <Toggle label="Public donor profile" desc="Show your name on project supporter lists" />
            <Toggle label="Anonymous by default" desc="Hide your name unless you choose to show it" />
            <Toggle label="Share impact badges" desc="Allow We Donate to post your impact on social channels" />
          </Panel>

          <Panel title="Security" subtitle="Account security">
            <div className="flex align-center gap-2 flex-wrap">
              <span className="badge badge-success">
                <Shield size={13} /> Account Protected
              </span>
              <span className="text-small text-secondary">Two-factor authentication</span>
            </div>
            <button className="btn btn-ghost btn-sm mt-3">Change Password</button>
          </Panel>
        </div>
      </div>
    </>
  )
}
