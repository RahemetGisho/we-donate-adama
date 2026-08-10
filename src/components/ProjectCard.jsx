import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Users, Clock, BadgeCheck, Heart, ArrowRight } from 'lucide-react'
import DonationModal from './DonationModal'

function ProgressBar({ pct }) {
  return (
    <div className="progress">
      <div className="progress-bar animate-bar" style={{ width: `${Math.min(pct, 100)}%` }} />
    </div>
  )
}

export default function ProjectCard({ project, index = 0 }) {
  const [modalOpen, setModalOpen] = useState(false)
  const pct = Math.round((project.raised / project.target) * 100)

  return (
    <>
      <article
        className="card card-hover project-card anim-fade-up"
        style={{ animationDelay: `${Math.min(index * 90, 500)}ms` }}
      >
        <div className="project-card-media">
          <img src={project.image} alt={project.title} loading="lazy" />
          <span className="badge badge-secondary project-cat">{project.category}</span>
          {project.verified && (
            <span className="badge badge-success project-verified">
              <BadgeCheck size={13} /> Verified
            </span>
          )}
        </div>
        <div className="project-card-body">
          <h3 className="project-card-title">
            <Link to={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
          <p className="project-card-desc">{project.short}</p>
          <div className="project-meta">
            <span>
              <MapPin size={14} /> {project.location}
            </span>
            <span>
              <Users size={14} /> {project.donors} donors
            </span>
          </div>
          <div className="project-funding">
            <div className="fund-row">
              <span className="fund-raised">ETB {project.raised.toLocaleString()}</span>
              <span className="fund-target">of ETB {project.target.toLocaleString()}</span>
            </div>
            <ProgressBar pct={pct} />
            <div className="fund-row">
              <span className="fund-pct">{pct}% funded</span>
              <span className="fund-days">
                {project.daysLeft > 0 ? (
                  <>
                    <Clock size={13} /> {project.daysLeft} days left
                  </>
                ) : (
                  'Completed'
                )}
              </span>
            </div>
          </div>
          <div className="project-card-actions">
            <Link to={`/projects/${project.slug}`} className="btn btn-ghost btn-sm flex-1">
              View Details
            </Link>
            <button
              className="btn btn-primary btn-sm flex-1"
              onClick={() => setModalOpen(true)}
              disabled={project.daysLeft === 0}
            >
              <Heart size={15} /> Donate
            </button>
          </div>
        </div>
      </article>

      {modalOpen && <DonationModal project={project} onClose={() => setModalOpen(false)} />}
    </>
  )
}

export function ProjectCardCompact({ project }) {
  const pct = Math.round((project.raised / project.target) * 100)
  return (
    <Link to={`/projects/${project.slug}`} className="compact-card">
      <img src={project.image} alt={project.title} loading="lazy" />
      <div className="compact-card-info">
        <h4>{project.title}</h4>
        <div className="fund-row text-small">
          <span className="fund-raised">ETB {project.raised.toLocaleString()}</span>
          <span className="fund-target">/ {project.target.toLocaleString()}</span>
        </div>
        <div className="progress">
          <div className="progress-bar" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-small text-secondary">
          {pct}% funded · {project.daysLeft > 0 ? `${project.daysLeft} days left` : 'Completed'} <ArrowRight size={13} />
        </span>
      </div>
    </Link>
  )
}
