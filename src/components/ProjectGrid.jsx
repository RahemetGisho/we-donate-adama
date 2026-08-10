import ProjectCard from './ProjectCard'
import Loading from './Loading'

export default function ProjectGrid({ projects, loading = false }) {
  if (loading) {
    return (
      <div className="grid grid-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card project-card-skeleton">
            <div className="skeleton" style={{ height: 200 }} />
            <div style={{ padding: 20 }}>
              <div className="skeleton" style={{ height: 20, marginBottom: 10 }} />
              <div className="skeleton" style={{ height: 14, marginBottom: 6 }} />
              <div className="skeleton" style={{ height: 14, marginBottom: 18 }} />
              <div className="skeleton" style={{ height: 32 }} />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (projects.length === 0) {
    return (
      <Loading
        icon="empty"
        title="No projects found"
        message="Try a different category or check back soon for newly verified projects."
      />
    )
  }

  return (
    <div className="grid grid-3">
      {projects.map((p, i) => (
        <ProjectCard key={p.id} project={p} index={i} />
      ))}
    </div>
  )
}
