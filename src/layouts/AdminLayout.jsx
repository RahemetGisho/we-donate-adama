import { Outlet } from 'react-router-dom'
import {
  LayoutDashboard, Users, UserCheck, ClipboardCheck, HeartHandshake,
  Package, BarChart3, Newspaper, Image, ShieldCheck, Bell, User, Settings
} from 'lucide-react'
import PortalLayout from './PortalLayout'

const sections = [
  {
    items: [
      { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard, end: true },
      { label: 'Users', to: '/admin/users', icon: Users },
      { label: 'Beneficiaries', to: '/admin/beneficiaries', icon: UserCheck },
      { label: 'Support Requests', to: '/admin/requests', icon: ClipboardCheck }
    ]
  },
  {
    label: 'Operations',
    items: [
      { label: 'Donations', to: '/admin/donations', icon: HeartHandshake },
      { label: 'Distribution', to: '/admin/distribution', icon: Package },
      { label: 'Reports', to: '/admin/reports', icon: BarChart3 },
      { label: 'News', to: '/admin/news', icon: Newspaper },
      { label: 'Gallery', to: '/admin/gallery', icon: Image }
    ]
  },
  {
    label: 'Governance',
    items: [
      { label: 'Audit Logs', to: '/admin/audit-logs', icon: ShieldCheck },
      { label: 'Notifications', to: '/admin/notifications', icon: Bell, badge: 3 },
      { label: 'Profile', to: '/admin/profile', icon: User },
      { label: 'Settings', to: '/admin/settings', icon: Settings }
    ]
  }
]

export default function AdminLayout() {
  return (
    <PortalLayout sections={sections} roleLabel="Administrator" accent="admin">
      <Outlet />
    </PortalLayout>
  )
}
