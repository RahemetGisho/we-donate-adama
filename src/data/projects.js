import { svgImage } from './imageHelper'

export const CATEGORIES = ['Education', 'Health', 'Food', 'Housing', 'Emergency', 'Community']

export const projects = [
  {
    id: 1,
    slug: 'school-supplies-for-adama-students',
    title: 'School Supplies for Adama Students',
    category: 'Education',
    location: 'Adama, Woreda 03',
    target: 100000,
    raised: 65000,
    donors: 86,
    daysLeft: 14,
    verified: true,
    verifiedBy: 'Adama City Administration',
    verifiedDate: 'July 18, 2026',
    status: 'Active',
    distribution: 'In Progress',
    beneficiaries: 450,
    image: svgImage({ title: 'School Supplies for Adama Students', category: 'education', seed: 'p1' }),
    short: 'Providing exercise books, pens, bags and uniforms for primary school students in need across Adama.',
    description:
      'Many students in Adama come from families facing economic hardship. Without basic school materials, their attendance and performance suffer. This project delivers complete school supply kits — notebooks, pens, pencils, geometry sets, backpacks and uniforms — directly to verified students through the city\u2019s schools.',
    need: 'The Ministry reports that over 8% of students in Adama miss classes regularly due to lack of basic materials. This project removes that barrier so every child can attend school with dignity.',
    funding: [
      { label: 'School Materials', pct: 45 },
      { label: 'Food Support', pct: 25 },
      { label: 'Transportation', pct: 15 },
      { label: 'Administration', pct: 15 }
    ],
    updates: [
      { date: 'August 4, 2026', title: 'Distribution schedule confirmed', text: 'Distribution will take place at Adama Woreda 03 primary schools starting August 20.' },
      { date: 'July 28, 2026', title: 'Beneficiary list verified', text: 'All 450 beneficiary students verified by the city education office and kebele leaders.' },
      { date: 'July 18, 2026', title: 'Project approved', text: 'Project verified and approved by Adama City Administration.' }
    ]
  },
  {
    id: 2,
    slug: 'emergency-food-support',
    title: 'Emergency Food Support for Vulnerable Families',
    category: 'Food',
    location: 'Adama, Multiple Woredas',
    target: 250000,
    raised: 145000,
    donors: 210,
    daysLeft: 9,
    verified: true,
    verifiedBy: 'Adama City Administration',
    verifiedDate: 'July 10, 2026',
    status: 'Active',
    distribution: 'In Progress',
    beneficiaries: 320,
    image: svgImage({ title: 'Emergency Food Support', category: 'food', seed: 'p2' }),
    short: 'Monthly food baskets for families facing acute food insecurity identified by kebele offices.',
    description:
      'Families identified through kebele social welfare assessments receive a monthly food basket containing grains, cooking oil, pulses and other essentials. Distribution happens at collection points across the city with full documentation of every handover.',
    need: 'Recent economic pressures have pushed many Adama families into acute food insecurity. This program provides immediate, dignified relief while families are connected to longer-term support programs.',
    funding: [
      { label: 'Food Baskets', pct: 80 },
      { label: 'Storage & Logistics', pct: 12 },
      { label: 'Administration', pct: 8 }
    ],
    updates: [
      { date: 'August 1, 2026', title: 'Round 3 distribution complete', text: '120 families received their third monthly basket. Receipts recorded for audit.' },
      { date: 'July 10, 2026', title: 'Project approved', text: 'Verified and approved by Adama City Administration.' }
    ]
  },
  {
    id: 3,
    slug: 'community-health-equipment',
    title: 'Community Health Equipment',
    category: 'Health',
    location: 'Adama, Health Center 04',
    target: 180000,
    raised: 180000,
    donors: 154,
    daysLeft: 0,
    verified: true,
    verifiedBy: 'Adama City Administration',
    verifiedDate: 'June 22, 2026',
    status: 'Completed',
    distribution: 'Completed',
    beneficiaries: 3000,
    image: svgImage({ title: 'Community Health Equipment', category: 'health', seed: 'p3' }),
    short: 'Medical equipment for the Adama community health center serving low-income neighborhoods.',
    description:
      'This project supplied vital signs monitors, sterilization equipment and examination tables to the community health center. The equipment expands the center\u2019s ability to serve over 3,000 residents annually.',
    need: 'The health center serves densely populated neighborhoods but lacked essential diagnostic equipment, forcing residents to travel far for basic checks.',
    funding: [
      { label: 'Medical Equipment', pct: 70 },
      { label: 'Installation & Training', pct: 20 },
      { label: 'Administration', pct: 10 }
    ],
    updates: [
      { date: 'July 30, 2026', title: 'Equipment installed', text: 'All equipment installed and staff trained. Center now serving at full capacity.' },
      { date: 'July 15, 2026', title: 'Funding completed', text: 'Project fully funded. Procurement began immediately.' },
      { date: 'June 22, 2026', title: 'Project approved', text: 'Verified by Adama City Administration health office.' }
    ]
  },
  {
    id: 4,
    slug: 'clean-water-initiative',
    title: 'Clean Water Initiative',
    category: 'Community',
    location: 'Adama, Sebat Ketema',
    target: 320000,
    raised: 88000,
    donors: 72,
    daysLeft: 30,
    verified: true,
    verifiedBy: 'Adama City Administration',
    verifiedDate: 'August 2, 2026',
    status: 'Active',
    distribution: 'Planned',
    beneficiaries: 1500,
    image: svgImage({ title: 'Clean Water Initiative', category: 'water', seed: 'p4' }),
    short: 'Borehole drilling and water point installation for a community without reliable clean water.',
    description:
      'The Sebat Ketema neighborhood relies on unsafe water sources. This initiative funds a borehole, pump installation and water point construction, managed in coordination with the city water utility.',
    need: 'Over 1,500 residents currently fetch water from a distant, often contaminated source. Access to clean water will reduce waterborne illness and shorten collection times for women and children.',
    funding: [
      { label: 'Borehole & Drilling', pct: 55 },
      { label: 'Pump & Installation', pct: 25 },
      { label: 'Water Point Structure', pct: 15 },
      { label: 'Administration', pct: 5 }
    ],
    updates: [
      { date: 'August 2, 2026', title: 'Project approved', text: 'Verified by water utility and Adama City Administration.' }
    ]
  },
  {
    id: 5,
    slug: 'support-vulnerable-families',
    title: 'Support for Vulnerable Families',
    category: 'Community',
    location: 'Adama, Woreda 06',
    target: 150000,
    raised: 62000,
    donors: 48,
    daysLeft: 21,
    verified: true,
    verifiedBy: 'Adama City Administration',
    verifiedDate: 'July 25, 2026',
    status: 'Active',
    distribution: 'In Progress',
    beneficiaries: 120,
    image: svgImage({ title: 'Support for Vulnerable Families', category: 'community', seed: 'p5' }),
    short: 'Multipurpose support for 120 families headed by elderly guardians and single parents.',
    description:
      'A holistic support package combining food vouchers, school fee assistance and household essentials for families identified as most vulnerable through kebele assessments.',
    need: 'Woreda 06 has a high concentration of elderly-headed and single-parent households living below the poverty line with little external support.',
    funding: [
      { label: 'Food Vouchers', pct: 50 },
      { label: 'School Fees', pct: 30 },
      { label: 'Household Items', pct: 15 },
      { label: 'Administration', pct: 5 }
    ],
    updates: [
      { date: 'August 6, 2026', title: 'First distribution round', text: '40 families received their first support packages.' },
      { date: 'July 25, 2026', title: 'Project approved', text: 'Approved by Adama City Administration.' }
    ]
  },
  {
    id: 6,
    slug: 'youth-skills-development',
    title: 'Youth Skills Development Program',
    category: 'Education',
    location: 'Adama, Youth Center',
    target: 200000,
    raised: 41000,
    donors: 33,
    daysLeft: 42,
    verified: true,
    verifiedBy: 'Adama City Administration',
    verifiedDate: 'August 1, 2026',
    status: 'Active',
    distribution: 'Planned',
    beneficiaries: 200,
    image: svgImage({ title: 'Youth Skills Development', category: 'youth', seed: 'p6' }),
    short: 'Vocational training in tailoring, IT and carpentry for unemployed youth in Adama.',
    description:
      'A 6-month vocational training program for unemployed young people, covering tailoring, basic IT and carpentry. Includes materials, instructor stipends and certification upon completion.',
    need: 'Youth unemployment remains a challenge in Adama. Market-aligned vocational training offers a concrete path to income and dignity.',
    funding: [
      { label: 'Training Materials', pct: 45 },
      { label: 'Instructors', pct: 35 },
      { label: 'Certification', pct: 10 },
      { label: 'Administration', pct: 10 }
    ],
    updates: [
      { date: 'August 1, 2026', title: 'Project approved', text: 'Verified by the city youth office.' }
    ]
  },
  {
    id: 7,
    slug: 'school-renovation-project',
    title: 'School Renovation Project',
    category: 'Education',
    location: 'Adama, Woreda 02',
    target: 400000,
    raised: 129000,
    donors: 95,
    daysLeft: 60,
    verified: true,
    verifiedBy: 'Adama City Administration',
    verifiedDate: 'July 20, 2026',
    status: 'Active',
    distribution: 'Planned',
    beneficiaries: 800,
    image: svgImage({ title: 'School Renovation Project', category: 'education', seed: 'p7' }),
    short: 'Renovation of classrooms and sanitation facilities at a public primary school.',
    description:
      'Repair of roofing, blackboards, windows and water access plus renovation of student sanitation blocks at one of Adama\u2019s largest public primary schools serving 800 children.',
    need: 'The school\u2019s aging infrastructure poses safety and health risks. Renovations will provide a safe learning environment for 800 students.',
    funding: [
      { label: 'Classroom Works', pct: 60 },
      { label: 'Sanitation Facilities', pct: 25 },
      { label: 'Water Access', pct: 10 },
      { label: 'Administration', pct: 5 }
    ],
    updates: [
      { date: 'July 20, 2026', title: 'Project approved', text: 'Verified by education office and city administration.' }
    ]
  },
  {
    id: 8,
    slug: 'women-entrepreneurship-support',
    title: 'Women Entrepreneurship Support',
    category: 'Community',
    location: 'Adama, Woreda 05',
    target: 180000,
    raised: 54000,
    donors: 40,
    daysLeft: 35,
    verified: true,
    verifiedBy: 'Adama City Administration',
    verifiedDate: 'July 29, 2026',
    status: 'Active',
    distribution: 'In Progress',
    beneficiaries: 60,
    image: svgImage({ title: 'Women Entrepreneurship Support', category: 'women', seed: 'p8' }),
    short: 'Startup grants and business training for women-led micro-enterprises.',
    description:
      'Women in Adama receive startup capital, business training and mentorship to launch or grow micro-enterprises such as food preparation, retail and textiles.',
    need: 'Women-led micro-enterprises face barriers to startup capital and formal business skills. This program provides both, with follow-up mentorship for sustainability.',
    funding: [
      { label: 'Startup Grants', pct: 65 },
      { label: 'Business Training', pct: 20 },
      { label: 'Mentorship', pct: 10 },
      { label: 'Administration', pct: 5 }
    ],
    updates: [
      { date: 'August 8, 2026', title: 'Training cohort begins', text: 'First cohort of 25 women started business training at the Adama women center.' },
      { date: 'July 29, 2026', title: 'Project approved', text: 'Approved by city administration.' }
    ]
  },
  {
    id: 9,
    slug: 'elderly-community-assistance',
    title: 'Elderly Community Assistance',
    category: 'Community',
    location: 'Adama, Woreda 01',
    target: 120000,
    raised: 36000,
    donors: 28,
    daysLeft: 18,
    verified: true,
    verifiedBy: 'Adama City Administration',
    verifiedDate: 'August 3, 2026',
    status: 'Active',
    distribution: 'Planned',
    beneficiaries: 90,
    image: svgImage({ title: 'Elderly Community Assistance', category: 'elderly', seed: 'p9' }),
    short: 'Monthly food and hygiene kits for elderly residents living alone.',
    description:
      'Elderly residents identified as living alone without family support receive monthly food, hygiene and essential health items delivered by volunteers.',
    need: 'Loneliness and lack of access to food and health items are severe among elderly residents without family support in Woreda 01.',
    funding: [
      { label: 'Food & Hygiene Kits', pct: 75 },
      { label: 'Delivery Volunteers', pct: 15 },
      { label: 'Administration', pct: 10 }
    ],
    updates: [
      { date: 'August 3, 2026', title: 'Project approved', text: 'Verified by social welfare office.' }
    ]
  },
  {
    id: 10,
    slug: 'emergency-housing-support',
    title: 'Emergency Housing Support',
    category: 'Housing',
    location: 'Adama, Multiple Woredas',
    target: 300000,
    raised: 98000,
    donors: 66,
    daysLeft: 27,
    verified: true,
    verifiedBy: 'Adama City Administration',
    verifiedDate: 'August 5, 2026',
    status: 'Active',
    distribution: 'In Progress',
    beneficiaries: 25,
    image: svgImage({ title: 'Emergency Housing Support', category: 'housing', seed: 'p10' }),
    short: 'Emergency shelter repair and rental support for families displaced by fire and eviction.',
    description:
      'Families who lost housing due to fire or displacement receive emergency shelter repair materials or short-term rental support while longer-term housing solutions are arranged.',
    need: 'Recent fire incidents displaced several Adama families overnight. This project provides immediate safe shelter while recovery planning continues.',
    funding: [
      { label: 'Shelter Repair', pct: 50 },
      { label: 'Rental Support', pct: 35 },
      { label: 'Household Items', pct: 10 },
      { label: 'Administration', pct: 5 }
    ],
    updates: [
      { date: 'August 5, 2026', title: 'Project approved', text: 'Emergency approval granted by city administration.' }
    ]
  }
]

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug)
}

export function getProjectById(id) {
  return projects.find((p) => p.id === Number(id))
}
