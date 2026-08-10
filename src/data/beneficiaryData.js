import { svgImage } from './imageHelper'

export const supportStatusSteps = [
  { key: 'identified', label: 'Identified', desc: 'Need identified by community or kebele office' },
  { key: 'kebele', label: 'Kebele Verification', desc: 'Verified by the local kebele administration' },
  { key: 'woreda', label: 'Woreda Review', desc: 'Reviewed by the woreda social welfare office' },
  { key: 'approval', label: 'City Approval', desc: 'Approved by Adama City Administration' },
  { key: 'published', label: 'Published', desc: 'Request published in the public marketplace' },
  { key: 'funded', label: 'Donor Support', desc: 'Receiving support from donors' },
  { key: 'distribution', label: 'Distribution', desc: 'Support being delivered' },
  { key: 'delivered', label: 'Delivery Confirmed', desc: 'Support received and confirmed' }
]

export const requests = [
  {
    id: 'REQ-2026-0142',
    category: 'Food',
    title: 'Monthly Food Support for Family of Five',
    description: 'My family of five needs monthly food support while I recover from an injury that has prevented me from working. We are registered with the kebele office and have supporting documents.',
    amount: 4500,
    status: 'Under Review',
    submitted: 'August 5, 2026',
    updated: 'August 7, 2026',
    stage: 'woreda',
    stageIndex: 2,
    documents: ['ID Card', 'Kebele Letter', 'Medical Report'],
    attachments: ['id-card.pdf', 'kebele-letter.pdf', 'medical-report.pdf']
  },
  {
    id: 'REQ-2026-0105',
    category: 'Education',
    title: 'School Fees for Two Children',
    description: 'Support to cover school fees and supplies for my two children at the Woreda 03 public school.',
    amount: 6800,
    status: 'Approved',
    submitted: 'July 22, 2026',
    updated: 'July 30, 2026',
    stage: 'published',
    stageIndex: 4,
    documents: ['ID Card', 'School Letter', 'Kebele Letter'],
    attachments: ['id-card.pdf', 'school-letter.pdf']
  },
  {
    id: 'REQ-2026-0088',
    category: 'Medical',
    title: 'Medical Treatment Assistance',
    description: 'Assistance for ongoing medical treatment costs at the Adama referral hospital.',
    amount: 12000,
    status: 'Completed',
    submitted: 'June 15, 2026',
    updated: 'July 25, 2026',
    stage: 'delivered',
    stageIndex: 7,
    documents: ['ID Card', 'Hospital Letter', 'Kebele Letter'],
    attachments: ['id-card.pdf', 'hospital-letter.pdf']
  }
]

export const beneficiaryNotifications = [
  { id: 1, type: 'info', title: 'Request under review', text: 'REQ-2026-0142 is being reviewed by the Woreda 04 social welfare office.', time: '2 days ago', read: false },
  { id: 2, type: 'success', title: 'Request approved', text: 'REQ-2026-0105 was approved and published. Support is now open.', time: '1 week ago', read: false },
  { id: 3, type: 'success', title: 'Support delivered', text: 'Your completed request REQ-2026-0088 was confirmed delivered.', time: '2 weeks ago', read: true },
  { id: 4, type: 'warning', title: 'Document needed', text: 'Please upload the updated kebele letter to keep REQ-2026-0142 on track.', time: '3 weeks ago', read: true }
]

export const supportSummary = {
  'Food': { icon: 'utensils', color: '#E5A72B' },
  'Education': { icon: 'book', color: '#2D7DD2' },
  'Medical': { icon: 'heart-pulse', color: '#DC4C4C' },
  'Housing': { icon: 'home', color: '#0F8B78' },
  'Emergency': { icon: 'siren', color: '#E5A72B' },
  'Clothing': { icon: 'shirt', color: '#7A3B8E' },
  'Other': { icon: 'package', color: '#64748B' }
}

export const requestCategories = ['Food', 'Education', 'Medical', 'Housing', 'Emergency', 'Clothing', 'Other']

export const proofDoc = svgImage({ title: 'Supporting Document', category: 'community', seed: 'doc1' })
