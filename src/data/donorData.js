import { projects } from './projects'

export const donationChart = [
  { month: 'Feb', amount: 3200 },
  { month: 'Mar', amount: 5100 },
  { month: 'Apr', amount: 4200 },
  { month: 'May', amount: 6800 },
  { month: 'Jun', amount: 5900 },
  { month: 'Jul', amount: 8200 }
]

export const donations = [
  {
    id: 'WD-2026-000124',
    projectId: 1,
    project: 'School Supplies for Adama Students',
    amount: 1000,
    date: 'August 8, 2026',
    method: 'Telebirr',
    status: 'Completed',
    impact: { students: 4, families: 1 }
  },
  {
    id: 'WD-2026-000117',
    projectId: 2,
    project: 'Emergency Food Support for Vulnerable Families',
    amount: 2500,
    date: 'July 29, 2026',
    method: 'Bank Transfer',
    status: 'Completed',
    impact: { families: 2 }
  },
  {
    id: 'WD-2026-000103',
    projectId: 3,
    project: 'Community Health Equipment',
    amount: 5000,
    date: 'July 15, 2026',
    method: 'Card Payment',
    status: 'Completed',
    impact: { patients: 40 }
  },
  {
    id: 'WD-2026-000092',
    projectId: 4,
    project: 'Clean Water Initiative',
    amount: 800,
    date: 'June 30, 2026',
    method: 'Telebirr',
    status: 'Completed',
    impact: { residents: 30 }
  },
  {
    id: 'WD-2026-000078',
    projectId: 5,
    project: 'Support for Vulnerable Families',
    amount: 1500,
    date: 'June 12, 2026',
    method: 'Bank Transfer',
    status: 'Completed',
    impact: { families: 1 }
  },
  {
    id: 'WD-2026-000064',
    projectId: 7,
    project: 'School Renovation Project',
    amount: 3000,
    date: 'May 25, 2026',
    method: 'Card Payment',
    status: 'Completed',
    impact: { students: 6 }
  },
  {
    id: 'WD-2026-000051',
    projectId: 8,
    project: 'Women Entrepreneurship Support',
    amount: 2000,
    date: 'May 4, 2026',
    method: 'Telebirr',
    status: 'Completed',
    impact: { women: 2 }
  },
  {
    id: 'WD-2026-000039',
    projectId: 9,
    project: 'Elderly Community Assistance',
    amount: 1200,
    date: 'April 18, 2026',
    method: 'Bank Transfer',
    status: 'Completed',
    impact: { elderly: 3 }
  },
  {
    id: 'WD-2026-000021',
    projectId: 6,
    project: 'Youth Skills Development Program',
    amount: 500,
    date: 'March 22, 2026',
    method: 'Telebirr',
    status: 'Completed',
    impact: { youth: 1 }
  },
  {
    id: 'WD-2026-000012',
    projectId: 10,
    project: 'Emergency Housing Support',
    amount: 1000,
    date: 'March 2, 2026',
    method: 'Bank Transfer',
    status: 'Completed',
    impact: { families: 1 }
  }
]

export const receipts = donations.map((d, i) => ({
  ...d,
  receiptNo: 'RCP-' + (1000 + i),
  taxDeductible: i % 2 === 0,
  issuedBy: 'We Donate — Adama City Administration'
}))

export const notifications = [
  { id: 1, type: 'success', title: 'Donation completed', text: 'Your ETB 1,000 donation to School Supplies for Adama Students was received.', time: '2 hours ago', read: false },
  { id: 2, type: 'info', title: 'Project update', text: 'Clean Water Initiative added a new update: Water point construction scheduled.', time: 'Yesterday', read: false },
  { id: 3, type: 'info', title: 'New verified project', text: 'A new verified project "Youth Skills Development Program" is now available.', time: '2 days ago', read: true },
  { id: 4, type: 'success', title: 'Impact report available', text: 'Your July impact summary is ready. 12 people impacted by your donations.', time: '1 week ago', read: true },
  { id: 5, type: 'warning', title: 'Receipt reminder', text: 'Download your tax-deductible receipts for 2026 before filing.', time: '2 weeks ago', read: true }
]
