import { Outlet } from 'react-router-dom'
import { LayoutDashboard, FolderOpen, HeartHandshake, Receipt, Bell, User, Settings } from 'lucide-react'
import PortalLayout from './PortalLayout'
import { useAuth } from '../context/AuthContext'

const sections = [
  {
    items: [
      { label: 'Dashboard', to: '/donor/dashboard', icon: LayoutDashboard, end: true },
      { label: 'Browse Projects', to: '/donor/projects', icon: FolderOpen },
      { label: 'My Donations', to: '/donor/donations', icon: HeartHandshake },
      { label: 'Receipts', to: '/donor/receipts', icon: Receipt }
    ]
  },
  {
    label: 'Account',
    items: [
      { label: 'Notifications', to: '/donor/notifications', icon: Bell, badge: 2 },
      { label: 'Profile', to: '/donor/profile', icon: User },
      { label: 'Settings', to: '/donor/settings', icon: Settings }
    ]
  }
]

export default function DonorLayout() {
  const { user } = useAuth()
  const first = user?.name?.split(' ')[0] || 'Donor'
  return (
    <PortalLayout
      sections={sections}
      roleLabel="Donor"
      accent="donor"
      aria-label={`Donor dashboard, welcome ${first}`}
    >
      <Outlet />
    </PortalLayout>
  )
}
