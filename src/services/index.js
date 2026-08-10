import { projects, getProjectBySlug, getProjectById } from '../data/projects'
import { donations, receipts } from '../data/donorData'
import { requests, supportStatusSteps } from '../data/beneficiaryData'
import { news, getNewsBySlug } from '../data/news'
import { gallery } from '../data/gallery'

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

export const projectService = {
  async listProjects({ category = 'All', query = '', page = 1, perPage = 9 } = {}) {
    await delay()
    let list = [...projects]
    if (category !== 'All') list = list.filter((p) => p.category === category)
    if (query) {
      const q = query.toLowerCase()
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.short.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)
      )
    }
    const total = list.length
    const start = (page - 1) * perPage
    return { items: list.slice(start, start + perPage), total, page, perPage }
  },

  async getProject(slug) {
    await delay(250)
    return getProjectBySlug(slug)
  },

  async getRelated(project, limit = 3) {
    await delay(150)
    return projects.filter((p) => p.id !== project.id).slice(0, limit)
  }
}

export const donationService = {
  async createDonation({ projectId, amount, donorName, method, type }) {
    await delay(600)
    const project = getProjectById(projectId)
    const id = 'WD-2026-' + String(130 + Math.floor(Math.random() * 900)).padStart(6, '0')
    return {
      id,
      projectId,
      project: project.title,
      amount: Number(amount),
      donor: donorName || 'Anonymous',
      method: method || 'Telebirr',
      type: type || 'Money',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      status: 'Completed'
    }
  },

  async listDonations() {
    await delay()
    return [...donations].sort((a, b) => new Date(b.date) - new Date(a.date))
  },

  async getDonation(id) {
    await delay()
    return donations.find((d) => d.id === id) || null
  },

  async listReceipts() {
    await delay()
    return receipts
  }
}

export const beneficiaryService = {
  async getProfile() {
    await delay()
    return {
      name: 'Sara Tadesse',
      idNumber: 'WD-ADM-000247',
      kebele: 'Kebele 05, Woreda 03',
      phone: '+251 92 345 6789',
      status: 'Verified',
      verifiedDate: 'February 10, 2026'
    }
  }
}

export const requestService = {
  async listRequests() {
    await delay()
    return requests
  },

  async getRequest(id) {
    await delay()
    return requests.find((r) => r.id === id) || null
  },

  async createRequest(payload) {
    await delay(800)
    const id = 'REQ-2026-' + String(150 + Math.floor(Math.random() * 500))
    return {
      id,
      ...payload,
      status: 'Submitted',
      submitted: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      updated: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      stageIndex: 1,
      stage: 'kebele'
    }
  },

  async getStatusSteps() {
    await delay(150)
    return supportStatusSteps
  }
}

export const notificationService = {
  async list() {
    await delay(200)
    return []
  }
}

export const adminService = {
  async listUsers() {
    await delay()
    return { users: [] }
  },

  async stats() {
    await delay()
    return {}
  }
}

export { news, getNewsBySlug, gallery }
