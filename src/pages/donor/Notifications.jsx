import { Bell } from 'lucide-react'
import { NotificationList } from '../../components/NotificationBell'
import { notifications } from '../../data/donorData'
import { DashHeading } from '../portalShared'

export default function DonorNotifications() {
  return (
    <>
      <DashHeading title="Notifications" greeting="Updates about your donations, projects and impact." />
      <NotificationList items={notifications} />
    </>
  )
}
