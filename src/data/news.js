import { svgImage } from './imageHelper'

export const news = [
  {
    id: 1,
    slug: 'we-donate-reaches-1000-families',
    title: 'We Donate Reaches 1,000 Supported Families',
    category: 'Community Update',
    date: 'August 10, 2026',
    author: 'Adama City Administration',
    featured: true,
    readMinutes: 4,
    image: svgImage({ title: 'We Donate Reaches 1,000 Supported Families', category: 'community', seed: 'n1' }),
    summary: 'The community support platform has reached a new milestone, connecting donors with 1,000 verified families across Adama.',
    content:
      'We Donate has officially supported its 1,000th family, marking a significant milestone for community solidarity in Adama. Since the platform launched, verified projects have channeled more than ETB 8.5 million into community needs spanning education, health, food security and housing.\n\nThe 1,000th family was supported through the Emergency Food Support project in Woreda 06. Every step — from need identification through kebele verification, woreda review, city administration approval and transparent distribution — was recorded on the platform for public accountability.\n\n"The people of Adama have shown that small acts, when combined, create enormous impact," said the program coordinator. "Each donation is verified, tracked and reported. That is what makes this community effort trustworthy."\n\nThe platform continues to expand with new verified projects opening every month. We invite donors, partners and volunteers to join the movement.'
  },
  {
    id: 2,
    slug: 'clean-water-initiative-launch',
    title: 'Clean Water Initiative Officially Launched in Sebat Ketema',
    category: 'Project News',
    date: 'August 6, 2026',
    author: 'Communications Office',
    readMinutes: 3,
    image: svgImage({ title: 'Clean Water Initiative Launches', category: 'water', seed: 'n2' }),
    summary: 'A new borehole project will bring reliable clean water to over 1,500 residents of the Sebat Ketema neighborhood.',
    content:
      'The Sebat Ketema neighborhood is one step closer to reliable clean water. The Clean Water Initiative, verified and approved by Adama City Administration, will fund a borehole, pump installation and a permanent water point.\n\nThe project responds to a need identified through kebele assessments showing over 1,500 residents currently depend on a distant and often contaminated water source.\n\nConstruction is scheduled to begin once 60% of the funding target is reached. The community has contributed labor for site preparation, and the city water utility will operate the facility after handover.'
  },
  {
    id: 3,
    slug: 'donors-week-2026',
    title: 'Adama Donors Week 2026 Brings the Community Together',
    category: 'Events',
    date: 'August 2, 2026',
    author: 'Events Office',
    readMinutes: 5,
    image: svgImage({ title: 'Adama Donors Week 2026', category: 'events', seed: 'n3' }),
    summary: 'A week-long series of exhibitions, verification tours and donation drives celebrates the spirit of giving in Adama.',
    content:
      'From August 18 to 24, Adama will host Donors Week 2026 — a celebration of community giving featuring project exhibitions, beneficiary verification tours, volunteer drives and a citywide donation campaign.\n\nResidents, businesses and diaspora Ethiopians are invited to tour active verified projects, meet implementing teams and contribute directly through the We Donate platform.\n\nLocal businesses are also being invited to become official partners, with recognition at the closing ceremony.'
  },
  {
    id: 4,
    slug: 'health-center-equipment-complete',
    title: 'Community Health Center Now Fully Equipped Thanks to Donors',
    category: 'Impact Story',
    date: 'July 30, 2026',
    author: 'Program Office',
    readMinutes: 4,
    image: svgImage({ title: 'Community Health Center Equipped', category: 'health', seed: 'n4' }),
    summary: 'Vital signs monitors and sterilization equipment are now serving 3,000 patients a year at the community health center.',
    content:
      'The Community Health Equipment project reached full funding and delivery. Medical equipment including vital signs monitors, sterilization units and examination tables are now operational.\n\nThe center serves densely populated low-income neighborhoods, and the new equipment means residents no longer travel long distances for basic diagnostic checks.\n\n"We are deeply grateful to every donor who made this possible," said the center director. "Transparency reports, including procurement documentation, are available to the public."'
  },
  {
    id: 5,
    slug: 'women-training-cohort-starts',
    title: 'First Cohort of Women Entrepreneurs Begins Business Training',
    category: 'Community Update',
    date: 'July 26, 2026',
    author: 'Women Office',
    readMinutes: 3,
    image: svgImage({ title: 'Women Entrepreneurs Training', category: 'women', seed: 'n5' }),
    summary: '25 women started a business training program that will prepare them to launch micro-enterprises with startup grants.',
    content:
      'The first cohort of 25 women began training at the Adama women center. Over six weeks they will learn business planning, bookkeeping, customer service and digital payments.\n\nUpon completion, participants receive startup grants funded through the Women Entrepreneurship Support project, followed by six months of mentorship.\n\n"This is more than a grant. It is a chance to build sustainable livelihoods," said a program mentor.'
  },
  {
    id: 6,
    slug: 'verification-process-guide',
    title: 'How We Verify: Inside the Community Needs Verification Process',
    category: 'Transparency',
    date: 'July 20, 2026',
    author: 'Accountability Office',
    readMinutes: 6,
    image: svgImage({ title: 'How We Verify', category: 'distribution', seed: 'n6' }),
    summary: 'A transparent look at how requests move from identification to verification and approval before ever reaching donors.',
    content:
      'Trust is built on verification. Before any request appears in the public marketplace, it passes through a strict chain: kebele identification, kebele verification, woreda review and final approval by the Adama City Administration.\n\nEvery approved project carries a verified badge with the verification date and the administering authority. Donations are tracked from contribution to distribution, and completion reports are published.\n\nThis process ensures that donor money reaches genuinely verified needs — and that every birr is accounted for.'
  }
]

export function getNewsBySlug(slug) {
  return news.find((n) => n.slug === slug)
}
