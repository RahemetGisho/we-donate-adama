export const mockUsers = [
  {
    id: 1,
    name: 'Besene Haile',
    email: 'donor@wedonate.et',
    password: 'donor123',
    role: 'donor',
    phone: '+251 91 234 5678',
    location: 'Adama',
    joined: 'January 12, 2026',
    memberType: 'Individual Donor',
    initials: 'BH'
  },
  {
    id: 2,
    name: 'Sara Tadesse',
    email: 'beneficiary@wedonate.et',
    password: 'benef123',
    role: 'beneficiary',
    phone: '+251 92 345 6789',
    location: 'Adama, Woreda 03',
    kebele: 'Kebele 05',
    idNumber: 'WD-ADM-000247',
    joined: 'February 3, 2026',
    initials: 'ST'
  },
  {
    id: 3,
    name: 'Admin',
    email: 'admin@wedonate.et',
    password: 'admin123',
    role: 'admin',
    phone: '+251 93 456 7890',
    location: 'Adama City Administration',
    title: 'Program Administrator',
    joined: 'December 1, 2025',
    initials: 'AD'
  }
]

export function findUser(email, password) {
  return mockUsers.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  )
}

export function findUserByEmail(email) {
  return mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase())
}

export function createUser({ role, name, email, phone, location }) {
  const existing = findUserByEmail(email)
  if (existing) return null
  const newUser = {
    id: mockUsers.length + 1,
    name,
    email,
    password: 'demo123',
    role,
    phone,
    location,
    joined: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    initials: name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  }
  mockUsers.push(newUser)
  return newUser
}
