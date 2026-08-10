import { NotificationList } from "../../components/NotificationBell";
import { DashHeading } from "../portalShared";

const adminNotifications = [
  {
    id: 1,
    type: "info",
    title: "New request submitted",
    text: "REQ-2026-0158 submitted by Yonas Girma for review.",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    type: "info",
    title: "Beneficiary awaiting verification",
    text: "BEN-0248 (Yonas Girma) is pending kebele verification.",
    time: "5 hours ago",
    read: false,
  },
  {
    id: 3,
    type: "warning",
    title: "Distribution approaching",
    text: "DIST-086 (Support for Vulnerable Families) is scheduled in 3 days.",
    time: "Yesterday",
    read: false,
  },
  {
    id: 4,
    type: "success",
    title: "Request approved",
    text: "REQ-2026-0105 approved and published to the marketplace.",
    time: "2 days ago",
    read: true,
  },
  {
    id: 5,
    type: "info",
    title: "Monthly report ready",
    text: "RPT-042 (July summary) is available to download.",
    time: "1 week ago",
    read: true,
  },
];

export default function AdminNotifications() {
  return (
    <>
      <DashHeading
        title="Notifications"
        greeting="Platform alerts and administrative tasks."
      />
      <NotificationList items={adminNotifications} />
    </>
  );
}
