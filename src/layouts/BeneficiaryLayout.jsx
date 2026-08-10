import { Outlet } from 'react-router-dom'
import { LayoutDashboard, ClipboardList, FilePlus2, Bell, User, PackageCheck } from 'lucide-react'
import PortalLayout from './PortalLayout'

const sections = [
  {
    items: [
      { label: 'Dashboard', to: '/beneficiary/dashboard', icon: LayoutDashboard, end: true },
      { label: 'My Requests', to: '/beneficiary/requests', icon: ClipboardList },
      { label: 'Create Request', to: '/beneficiary/request/create', icon: FilePlus2 },
      { label: 'Support Status', to: '/beneficiary/support-status', icon: PackageCheck }
    ]
  },
  {
    label: 'Account',
    items: [
      { label: 'Notifications', to: '/beneficiary/notifications', icon: Bell, badge: 2 },
      { label: 'Profile', to: '/beneficiary/profile', icon: User }
    ]
  }
]

export default function BeneficiaryLayout() {
  return (
    <PortalLayout sections={sections} roleLabel="Beneficiary" accent="beneficiary">
      <Outlet />
    </PortalLayout>
  )
}
