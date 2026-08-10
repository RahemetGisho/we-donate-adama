import { useState, useEffect, useCallback } from 'react'
import { Search } from 'lucide-react'
import { projectService } from '../../services'
import ProjectGrid from '../../components/ProjectGrid'
import { DashHeading } from '../portalShared'

const categories = ['All', 'Education', 'Health', 'Food', 'Housing', 'Emergency', 'Community']

export default function DonorProjects() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(() => {
    setLoading(true)
    projectService.listProjects({ category, query, perPage: 9 }).then((res) => {
      setItems(res.items)
      setLoading(false)
    })
  }, [category, query])

  useEffect(() => {
    const t = setTimeout(load, 250)
    return () => clearTimeout(t)
  }, [load])

  return (
    <>
      <DashHeading
        title="Browse Projects"
        greeting="Discover verified community needs and make an impact."
      />

      <div className="projects-toolbar" style={{ maxWidth: 'none' }}>
        <div className="projects-search">
          <Search size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects…" aria-label="Search projects" />
        </div>
        <div className="filter-tabs">
          {categories.map((c) => (
            <button key={c} className={`filter-tab ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <ProjectGrid projects={items} loading={loading} />
    </>
  )
}
