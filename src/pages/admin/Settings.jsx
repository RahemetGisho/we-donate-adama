import { useState } from 'react'
import { Save, Shield } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { DashHeading, Panel } from '../portalShared'

function Toggle({ label, desc }) {
  const [on, setOn] = useState(true)
  return (
    <div className="toggle-row">
      <div className="flex-1">
        <div className="font-semibold text-small">{label}</div>
        <p className="text-small text-secondary">{desc}</p>
      </div>
      <button role="switch" aria-checked={on} aria-label={label} className={`toggle ${on ? 'on' : ''}`} onClick={() => setOn(!on)}>
        <span />
      </button>
    </div>
  )
}

export default function AdminSettings() {
  const toast = useToast()

  return (
    <>
      <DashHeading title="Settings" greeting="Platform configuration and admin preferences." />

      <div className="dash-grid-2">
        <Panel title="Platform" subtitle="Global platform configuration">
          <Toggle label="Public verification badges" desc="Show verified badges on public projects" />
          <Toggle label="Automatic receipts" desc="Issue receipts automatically for completed donations" />
          <Toggle label="New user approvals" desc="Require admin approval for new beneficiary accounts" />
          <Toggle label="Maintenance mode" desc="Temporarily disable public access for maintenance" />
          <button className="btn btn-primary mt-4" onClick={() => toast.success('Saved', 'Platform settings saved.')}>
            <Save size={16} /> Save Settings
          </button>
        </Panel>

        <div className="flex flex-col gap-6">
          <Panel title="Security" subtitle="Administrator access controls">
            <div className="flex align-center gap-2 flex-wrap mb-3">
              <span className="badge badge-success">
                <Shield size={13} /> Two-Factor Enabled
              </span>
              <span className="text-small text-secondary">Require 2FA for all admin staff</span>
            </div>
            <Toggle label="Require 2FA for admins" desc="All administrator accounts must use 2FA" />
            <Toggle label="Session timeout" desc="Auto sign-out after 30 minutes of inactivity" />
          </Panel>

          <Panel title="Data & Exports" subtitle="Manage platform data">
            <button className="btn btn-ghost btn-sm" onClick={() => toast.info('Export', 'Full platform export coming soon.')}>
              Export All Data
            </button>
            <button className="btn btn-ghost btn-sm mt-2" style={{ color: 'var(--danger)' }} onClick={() => toast.warning('Caution', 'Destructive actions are disabled in demo mode.')}>
              Danger Zone
            </button>
          </Panel>
        </div>
      </div>
    </>
  )
}
