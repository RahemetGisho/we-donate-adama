import { svgImage } from './imageHelper'

export const gallery = [
  { id: 1, title: 'Food Basket Distribution', category: 'Distribution', date: 'August 5, 2026', location: 'Woreda 06 Collection Point', image: svgImage({ title: 'Food Basket Distribution', category: 'distribution', seed: 'g1' }) },
  { id: 2, title: 'Students Receiving School Kits', category: 'Education', date: 'August 2, 2026', location: 'Woreda 03 Primary School', image: svgImage({ title: 'Students Receiving School Kits', category: 'education', seed: 'g2' }) },
  { id: 3, title: 'Health Center Handover', category: 'Health', date: 'July 30, 2026', location: 'Adama Health Center 04', image: svgImage({ title: 'Health Center Handover', category: 'health', seed: 'g3' }) },
  { id: 4, title: 'Community Water Point Planning', category: 'Community', date: 'July 25, 2026', location: 'Sebat Ketema', image: svgImage({ title: 'Community Water Point Planning', category: 'water', seed: 'g4' }) },
  { id: 5, title: 'Donors Week Opening', category: 'Events', date: 'July 20, 2026', location: 'Adama City Hall', image: svgImage({ title: 'Donors Week Opening', category: 'events', seed: 'g5' }) },
  { id: 6, title: 'Volunteers Packing Food', category: 'Volunteers', date: 'July 18, 2026', location: 'Central Warehouse', image: svgImage({ title: 'Volunteers Packing Food', category: 'volunteers', seed: 'g6' }) },
  { id: 7, title: 'Youth Training Workshop', category: 'Education', date: 'July 15, 2026', location: 'Adama Youth Center', image: svgImage({ title: 'Youth Training Workshop', category: 'youth', seed: 'g7' }) },
  { id: 8, title: 'Elderly Home Visits', category: 'Community', date: 'July 12, 2026', location: 'Woreda 01', image: svgImage({ title: 'Elderly Home Visits', category: 'elderly', seed: 'g8' }) },
  { id: 9, title: 'Women Entrepreneur Meetup', category: 'Events', date: 'July 8, 2026', location: 'Adama Women Center', image: svgImage({ title: 'Women Entrepreneur Meetup', category: 'women', seed: 'g9' }) },
  { id: 10, title: 'Classroom Renovation Works', category: 'Education', date: 'July 3, 2026', location: 'Woreda 02 Public School', image: svgImage({ title: 'Classroom Renovation Works', category: 'housing', seed: 'g10' }) },
  { id: 11, title: 'Emergency Shelter Delivery', category: 'Distribution', date: 'June 28, 2026', location: 'Multiple Woredas', image: svgImage({ title: 'Emergency Shelter Delivery', category: 'housing', seed: 'g11' }) },
  { id: 12, title: 'Community Forum at City Hall', category: 'Community', date: 'June 20, 2026', location: 'Adama City Hall', image: svgImage({ title: 'Community Forum at City Hall', category: 'events', seed: 'g12' }) }
]

export const galleryCategories = ['All', 'Community', 'Education', 'Health', 'Events', 'Distribution', 'Volunteers']
