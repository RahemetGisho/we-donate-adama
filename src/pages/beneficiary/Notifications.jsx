import { NotificationList } from '../../components/NotificationBell'
import { beneficiaryNotifications } from '../../data/beneficiaryData'
import { DashHeading } from '../portalShared'

export default function BeneficiaryNotifications() {
  return (
    <>
      <DashHeading title="Notifications" greeting="Updates about your requests and support." />
      <NotificationList items={beneficiaryNotifications} />
    </>
  )
}
