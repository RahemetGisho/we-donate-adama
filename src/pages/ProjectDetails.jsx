import { useState, useEffect, useCallback } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import {
  MapPin, BadgeCheck, Users, Clock, Share2, Heart, ArrowLeft, ArrowRight,
  ShieldCheck, CalendarDays, Package, Building2, ChevronRight, CheckCircle2
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import DonationModal from '../components/DonationModal'
import { ProjectCardCompact } from '../components/ProjectCard'
import { useToast } from '../context/ToastContext'
import { projectService } from '../services'
import { Reveal } from '../hooks/useReveal'
import { PageLoading } from '../components/Loading'
import './ProjectDetails.css'

export default function ProjectDetails() {
  const { slug } = useParams()
  const [project, setProject] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const toast = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    let active = true
    setLoading(true)
    projectService.getProject(slug).then((p) => {
      if (!p) {
        setLoading(false)
        navigate('/projects', { replace: true })
        return
      }
      if (active) {
        setProject(p)
        projectService.getRelated(p).then((r) => active && setRelated(r))
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [slug, navigate])

  const pct = project ? Math.round((project.raised / project.target) * 100) : 0

  const share = useCallback(() => {
    if (navigator.share) {
      navigator.share({ title: project.title, url: window.location.href }).catch(() => {})
    } else {
      navigator.clipboard?.writeText(window.location.href).then(() => {
        toast.success('Link copied', 'Project link copied to your clipboard.')
      })
    }
  }, [project, toast])

  if (loading) return <PageLoading />

  if (!project) return null

  return (
    <>
      <div className="project-detail-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight className="sep" size={14} />
            <Link to="/projects">Projects</Link>
            <ChevronRight className="sep" size={14} />
            <span className="current">{project.title}</span>
          </nav>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 44 }}>
        <div className="container">
          <Link to="/projects" className="btn-link mb-4">
            <ArrowLeft size={16} /> Back to Projects
          </Link>

          <div className="pd-grid">
            <div className="pd-media-col">
              <div className="pd-media">
                <img src={project.image} alt={project.title} />
                <span className="badge badge-secondary pd-cat">{project.category}</span>
                {project.verified && (
                  <span className="badge badge-success pd-verified">
                    <BadgeCheck size={13} /> Verified
                  </span>
                )}
              </div>
            </div>

            <div className="pd-info-col">
              <div className="pd-title">
                <h1>{project.title}</h1>
              </div>

              <div className="pd-meta">
                <span className="pd-meta-item">
                  <MapPin size={16} /> {project.location}
                </span>
                <span className="pd-meta-item">
                  <Users size={16} /> {project.donors} donors
                </span>
                <span className="pd-meta-item">
                  <Clock size={16} />
                  {project.daysLeft > 0 ? `${project.daysLeft} days left` : 'Fully funded'}
                </span>
              </div>

              <div className="pd-funding">
                <div className="fund-row">
                  <span className="pd-raised">ETB {project.raised.toLocaleString()}</span>
                  <span className="fund-target">raised of ETB {project.target.toLocaleString()} target</span>
                </div>
                <div className="progress">
                  <div className="progress-bar animate-bar" style={{ width: `${Math.min(pct, 100)}%` }} />
                </div>
                <div className="fund-row">
                  <span className="fund-pct">{pct}% funded</span>
                  <span className="text-small text-secondary">
                    {project.daysLeft > 0 ? `ETB ${(project.target - project.raised).toLocaleString()} still needed` : 'Goal reached'}
                  </span>
                </div>
              </div>

              <div className="pd-beneficiaries">
                <Users size={20} />
                <div>
                  <strong>{project.beneficiaries.toLocaleString()} beneficiaries</strong>
                  <span className="text-small text-secondary"> expected to be supported</span>
                </div>
              </div>

              <div className="pd-actions">
                <button className="btn btn-primary btn-lg flex-1" onClick={() => setModalOpen(true)} disabled={project.daysLeft === 0}>
                  <Heart size={19} /> Donate Now
                </button>
                <button className="btn btn-ghost btn-lg" onClick={share}>
                  <Share2 size={18} /> Share Project
                </button>
              </div>

              <div className="pd-verified-card">
                <ShieldCheck size={22} className="text-success" />
                <div>
                  <strong>Verified by Adama City Administration</strong>
                  <div className="text-small text-secondary">
                    Verified on {project.verifiedDate} · Status: {project.status} · Distribution: {project.distribution}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detail columns */}
          <div className="pd-detail-grid mt-5">
            <div className="pd-main">
              <Reveal>
                <section className="pd-section">
                  <h2>About This Project</h2>
                  <p>{project.description}</p>
                </section>
              </Reveal>

              <Reveal>
                <section className="pd-section">
                  <h2>Community Need</h2>
                  <div className="pd-need">
                    <Building2 size={22} className="text-secondary" />
                    <p>{project.need}</p>
                  </div>
                </section>
              </Reveal>

              <Reveal>
                <section className="pd-section">
                  <h2>Funding Breakdown</h2>
                  <div className="pd-funding-breakdown">
                    {project.funding.map((f, i) => (
                      <div key={f.label} className="fb-row">
                        <div className="fb-head">
                          <span className="font-semibold">{f.label}</span>
                          <span className="fund-pct">{f.pct}%</span>
                        </div>
                        <div className="progress">
                          <div className="progress-bar animate-bar" style={{ width: `${f.pct}%`, animationDelay: `${i * 0.12}s` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>

              <Reveal>
                <section className="pd-section">
                  <h2>Impact</h2>
                  <div className="pd-impact-stats">
                    <div className="pd-impact-item">
                      <Users size={24} />
                      <strong>{project.beneficiaries.toLocaleString()}</strong>
                      <span>Beneficiaries</span>
                    </div>
                    <div className="pd-impact-item">
                      <MapPin size={24} />
                      <strong>{project.location.split(',')[0]}</strong>
                      <span>Community</span>
                    </div>
                    <div className="pd-impact-item">
                      <Package size={24} />
                      <strong>{project.distribution}</strong>
                      <span>Distribution</span>
                    </div>
                  </div>
                </section>
              </Reveal>

              <Reveal>
                <section className="pd-section">
                  <h2>Updates</h2>
                  <div className="pd-updates">
                    {project.updates.map((u, i) => (
                      <div key={i} className="pd-update">
                        <span className="pd-update-dot" />
                        <div>
                          <div className="flex align-center gap-2 flex-wrap">
                            <strong>{u.title}</strong>
                            <span className="badge badge-neutral">
                              <CalendarDays size={12} /> {u.date}
                            </span>
                          </div>
                          <p className="text-small text-secondary mt-1">{u.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>
            </div>

            <aside className="pd-side">
              <div className="card pd-side-card">
                <h3>Transparency</h3>
                <div className="pd-trans-item">
                  <ShieldCheck size={18} className="text-success" />
                  <div>
                    <span>Verified By</span>
                    <strong>{project.verifiedBy}</strong>
                  </div>
                </div>
                <div className="pd-trans-item">
                  <CalendarDays size={18} className="text-secondary" />
                  <div>
                    <span>Verification Date</span>
                    <strong>{project.verifiedDate}</strong>
                  </div>
                </div>
                <div className="pd-trans-item">
                  <CheckCircle2 size={18} className="text-secondary" />
                  <div>
                    <span>Project Status</span>
                    <strong>{project.status}</strong>
                  </div>
                </div>
                <div className="pd-trans-item">
                  <Package size={18} className="text-secondary" />
                  <div>
                    <span>Distribution Status</span>
                    <strong>{project.distribution}</strong>
                  </div>
                </div>
              </div>

              <div className="card pd-side-card pd-donate-card">
                <h3>Make a Difference</h3>
                <p className="text-small text-secondary">
                  Your donation will be tracked and reported until delivery is confirmed.
                </p>
                <button className="btn btn-primary btn-block mt-2" onClick={() => setModalOpen(true)} disabled={project.daysLeft === 0}>
                  <Heart size={17} /> Donate Now
                </button>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <section className="mt-5">
              <div className="flex align-center justify-between mb-3">
                <h2 style={{ fontSize: '1.3rem' }}>Related Projects</h2>
                <Link to="/projects" className="btn-link">
                  View all <ArrowRight size={16} />
                </Link>
              </div>
              <div className="grid grid-2">
                {related.map((p) => (
                  <ProjectCardCompact key={p.id} project={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </section>

      {modalOpen && <DonationModal project={project} onClose={() => setModalOpen(false)} />}
    </>
  )
}
