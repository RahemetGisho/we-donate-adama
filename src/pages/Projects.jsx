import { useState, useEffect, useCallback } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import ProjectGrid from '../components/ProjectGrid'
import { projectService } from '../services'

const categories = ['All', 'Education', 'Health', 'Food', 'Housing', 'Emergency', 'Community']

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [debounced, setDebounced] = useState('')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 400)
    return () => clearTimeout(t)
  }, [query])

  useEffect(() => {
    setPage(1)
  }, [category, debounced])

  const load = useCallback(() => {
    setLoading(true)
    projectService.listProjects({ category, query: debounced, page, perPage: 9 }).then((res) => {
      setItems(res.items)
      setTotal(res.total)
      setLoading(false)
    })
  }, [category, debounced, page])

  useEffect(() => {
    load()
  }, [load])

  const totalPages = Math.ceil(total / 9)

  return (
    <>
      <PageHeader
        title="Community Projects"
        subtitle="Browse verified community needs across Adama. Every project has passed city administration verification."
      />

      <section className="section">
        <div className="container">
          <div className="projects-toolbar">
            <div className="projects-search">
              <Search size={18} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, locations…"
                aria-label="Search projects"
              />
            </div>
            <div className="filter-tabs" role="tablist" aria-label="Filter by category">
              {categories.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={category === c}
                  className={`filter-tab ${category === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="text-small text-secondary mb-3">
            {loading ? 'Loading projects…' : `${total} verified project${total === 1 ? '' : 's'} found`}
          </div>

          <ProjectGrid projects={items} loading={loading} />

          {totalPages > 1 && (
            <div className="pagination">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                Previous
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} className={page === i + 1 ? 'active' : ''} onClick={() => setPage(i + 1)}>
                  {i + 1}
                </button>
              ))}
              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                Next
              </button>
            </div>
          )}

          <div className="verification-note mt-5">
            <SlidersHorizontal size={20} className="text-secondary" />
            <div>
              <strong>Only verified projects appear here.</strong>
              <p className="text-small text-secondary">
                Each project carries the “Verified by Adama City Administration” badge after passing
                kebele verification, woreda review and city approval.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
