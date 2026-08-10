import { projects } from './projects'

export const adminStats = {
  totalUsers: 1843,
  totalBeneficiaries: 527,
  totalDonors: 1216,
  totalDonations: 8450,
  totalProjects: 356,
  totalRequests: 492,
  pendingRequests: 23,
  verifiedBeneficiaries: 431,
  distributionActive: 12,
  monthlyDonation: 812000,
  monthlyTrend: 12.4,
  activeNow: 34
}

export const adminUsers = [
  { id: 'USR-1001', name: 'Besene Haile', email: 'donor@wedonate.et', role: 'Donor', status: 'Active', joined: 'January 12, 2026', donations: 12, initials: 'BH' },
  { id: 'USR-1002', name: 'Sara Tadesse', email: 'beneficiary@wedonate.et', role: 'Beneficiary', status: 'Active', joined: 'February 3, 2026', requests: 3, initials: 'ST' },
  { id: 'USR-1003', name: 'Mekdes Alemu', email: 'mekdes@example.et', role: 'Donor', status: 'Active', joined: 'March 18, 2026', donations: 8, initials: 'MA' },
  { id: 'USR-1004', name: 'Yonas Girma', email: 'yonas@example.et', role: 'Beneficiary', status: 'Pending Verification', joined: 'July 30, 2026', requests: 1, initials: 'YG' },
  { id: 'USR-1005', name: 'Ruth Bekele', email: 'ruth@example.et', role: 'Donor', status: 'Active', joined: 'April 9, 2026', donations: 5, initials: 'RB' },
  { id: 'USR-1006', name: 'Dawit Mengistu', email: 'dawit@example.et', role: 'Donor', status: 'Inactive', joined: 'May 21, 2026', donations: 2, initials: 'DM' },
  { id: 'USR-1007', name: 'Hana Kebede', email: 'hana@example.et', role: 'Beneficiary', status: 'Active', joined: 'June 2, 2026', requests: 2, initials: 'HK' },
  { id: 'USR-1008', name: 'Samuel Tesfaye', email: 'samuel@example.et', role: 'Beneficiary', status: 'Rejected', joined: 'July 14, 2026', requests: 1, initials: 'ST' }
]

export const adminBeneficiaries = [
  { id: 'BEN-0247', name: 'Sara Tadesse', kebele: 'Kebele 05, Woreda 03', category: 'Family', status: 'Verified', verifiedDate: 'February 10, 2026', requests: 3, initials: 'ST' },
  { id: 'BEN-0248', name: 'Yonas Girma', kebele: 'Kebele 02, Woreda 06', category: 'Individual', status: 'Pending', verifiedDate: '—', requests: 1, initials: 'YG' },
  { id: 'BEN-0236', name: 'Hana Kebede', kebele: 'Kebele 08, Woreda 01', category: 'Elderly', status: 'Verified', verifiedDate: 'June 12, 2026', requests: 2, initials: 'HK' },
  { id: 'BEN-0229', name: 'Samuel Tesfaye', kebele: 'Kebele 03, Woreda 04', category: 'Individual', status: 'Rejected', verifiedDate: '—', requests: 1, initials: 'ST' },
  { id: 'BEN-0221', name: 'Meron Asrat', kebele: 'Kebele 01, Woreda 02', category: 'Family', status: 'Verified', verifiedDate: 'May 30, 2026', requests: 4, initials: 'MA' },
  { id: 'BEN-0210', name: 'Tesfaye Wondimu', kebele: 'Kebele 04, Woreda 05', category: 'Elderly', status: 'Verified', verifiedDate: 'April 22, 2026', requests: 2, initials: 'TW' }
]

export const adminRequests = [
  { id: 'REQ-2026-0158', beneficiary: 'Yonas Girma', category: 'Housing', amount: 8000, status: 'Pending', submitted: 'August 8, 2026', priority: 'High' },
  { id: 'REQ-2026-0142', beneficiary: 'Sara Tadesse', category: 'Food', amount: 4500, status: 'Under Review', submitted: 'August 5, 2026', priority: 'Medium' },
  { id: 'REQ-2026-0136', beneficiary: 'Meron Asrat', category: 'Education', amount: 6000, status: 'Pending', submitted: 'August 2, 2026', priority: 'Medium' },
  { id: 'REQ-2026-0105', beneficiary: 'Sara Tadesse', category: 'Education', amount: 6800, status: 'Approved', submitted: 'July 22, 2026', priority: 'Low' },
  { id: 'REQ-2026-0094', beneficiary: 'Hana Kebede', category: 'Medical', amount: 10000, status: 'Approved', submitted: 'July 8, 2026', priority: 'High' },
  { id: 'REQ-2026-0088', beneficiary: 'Sara Tadesse', category: 'Medical', amount: 12000, status: 'Completed', submitted: 'June 15, 2026', priority: 'High' }
]

export const adminDonations = [
  { id: 'WD-2026-000130', donor: 'Ruth Bekele', project: 'Clean Water Initiative', amount: 3000, date: 'August 9, 2026', method: 'Telebirr', status: 'Completed' },
  { id: 'WD-2026-000124', donor: 'Besene Haile', project: 'School Supplies for Adama Students', amount: 1000, date: 'August 8, 2026', method: 'Telebirr', status: 'Completed' },
  { id: 'WD-2026-000121', donor: 'Mekdes Alemu', project: 'Youth Skills Development Program', amount: 2500, date: 'August 7, 2026', method: 'Bank Transfer', status: 'Completed' },
  { id: 'WD-2026-000118', donor: 'Anonymous', project: 'Emergency Food Support for Vulnerable Families', amount: 1500, date: 'August 6, 2026', method: 'Card', status: 'Completed' },
  { id: 'WD-2026-000115', donor: 'Ruth Bekele', project: 'Emergency Housing Support', amount: 2000, date: 'August 4, 2026', method: 'Telebirr', status: 'Pending' },
  { id: 'WD-2026-000110', donor: 'Besene Haile', project: 'Women Entrepreneurship Support', amount: 1200, date: 'July 30, 2026', method: 'Bank Transfer', status: 'Completed' },
  { id: 'WD-2026-000108', donor: 'Dawit Mengistu', project: 'Elderly Community Assistance', amount: 800, date: 'July 28, 2026', method: 'Telebirr', status: 'Completed' }
]

export const adminDistribution = [
  { id: 'DIST-088', project: 'School Supplies for Adama Students', location: 'Woreda 03 Primary Schools', scheduled: 'August 20, 2026', units: 450, status: 'Planned' },
  { id: 'DIST-087', project: 'Emergency Food Support for Vulnerable Families', location: 'Woreda 06 Collection Point', scheduled: 'August 18, 2026', units: 120, status: 'Preparing' },
  { id: 'DIST-086', project: 'Support for Vulnerable Families', location: 'Woreda 06', scheduled: 'August 12, 2026', units: 40, status: 'In Progress' },
  { id: 'DIST-085', project: 'Elderly Community Assistance', location: 'Woreda 01', scheduled: 'August 25, 2026', units: 90, status: 'Planned' },
  { id: 'DIST-084', project: 'Community Health Equipment', location: 'Health Center 04', scheduled: 'July 30, 2026', units: 12, status: 'Completed' },
  { id: 'DIST-083', project: 'Women Entrepreneurship Support', location: 'Adama Women Center', scheduled: 'August 8, 2026', units: 25, status: 'Completed' }
]

export const adminReports = [
  { id: 'RPT-042', title: 'Monthly Donation Summary — July 2026', type: 'Donations', generated: 'August 1, 2026', size: '1.2 MB', status: 'Ready' },
  { id: 'RPT-041', title: 'Distribution Completion Report — June 2026', type: 'Distribution', generated: 'July 5, 2026', size: '890 KB', status: 'Ready' },
  { id: 'RPT-040', title: 'Beneficiary Verification Audit', type: 'Audit', generated: 'June 30, 2026', size: '2.1 MB', status: 'Ready' },
  { id: 'RPT-039', title: 'Fund Utilization by Category — Q2 2026', type: 'Finance', generated: 'June 20, 2026', size: '1.6 MB', status: 'Ready' },
  { id: 'RPT-038', title: 'Platform User Growth Report', type: 'Users', generated: 'June 15, 2026', size: '740 KB', status: 'Ready' }
]

export const adminAuditLogs = [
  { id: 1, actor: 'Admin', action: 'Approved request REQ-2026-0105', target: 'Request', time: 'August 7, 2026, 10:42 AM' },
  { id: 2, actor: 'System', action: 'Donation WD-2026-000124 recorded', target: 'Donation', time: 'August 8, 2026, 4:18 PM' },
  { id: 3, actor: 'Admin', action: 'Verified beneficiary BEN-0248', target: 'Beneficiary', time: 'August 6, 2026, 9:15 AM' },
  { id: 4, actor: 'Moderator', action: 'Published news: Clean Water Initiative Launches', target: 'News', time: 'August 6, 2026, 8:00 AM' },
  { id: 5, actor: 'System', action: 'Scheduled distribution DIST-086', target: 'Distribution', time: 'August 5, 2026, 2:30 PM' },
  { id: 6, actor: 'Admin', action: 'Updated project: Support for Vulnerable Families', target: 'Project', time: 'August 4, 2026, 11:05 AM' },
  { id: 7, actor: 'Beneficiary Sara', action: 'Submitted request REQ-2026-0142', target: 'Request', time: 'August 5, 2026, 3:22 PM' },
  { id: 8, actor: 'System', action: 'Monthly report RPT-042 generated', target: 'Report', time: 'August 1, 2026, 12:00 AM' }
]

export const categoryDonationData = projects.slice(0, 6).map((p) => ({
  label: p.category,
  value: Math.round((p.raised / 1000) * 10) / 10
}))
