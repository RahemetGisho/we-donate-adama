import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, ShieldCheck, Users, HandHeart, MapPin, Search,
  ClipboardCheck, BadgeCheck, Wallet, HandCoins, Truck, HeartPulse,
  Users2, Banknote, Leaf, Target, Activity, Sparkles,
  BookOpen, Utensils, PhoneCall, GraduationCap, Stethoscope
} from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import StatCard from '../components/StatCard'
import ProjectCard from '../components/ProjectCard'
import { Reveal } from '../hooks/useReveal'
import { projectService } from '../services'
import { svgImage } from '../data/imageHelper'
import './Home.css'

const heroCards = [
  { icon: BadgeCheck, title: 'Verified Need', sub: 'Checked by city admin', pos: 'float-card-1' },
  { icon: Users, title: '12 Families', sub: 'Supported this month', pos: 'float-card-2' },
  { icon: Wallet, title: 'ETB 245,000', sub: 'Raised so far', pos: 'float-card-3' }
]

const stats = [
  { icon: Users, value: 12500, suffix: '+', label: 'People Supported' },
  { icon: ShieldCheck, value: 350, suffix: '+', label: 'Verified Projects' },
  { icon: Banknote, value: 8.5, prefix: 'ETB ', suffix: 'M', decimals: 1, label: 'Donations Received' },
  { icon: HeartPulse, value: 120, suffix: '+', label: 'Active Donors' }
]

const pillars = [
  { icon: Search, title: 'Transparency', desc: 'Every donation is tracked from contribution to distribution with public records.' },
  { icon: ShieldCheck, title: 'Verification', desc: 'Community needs are verified by kebele offices, woreda review and city administration.' },
  { icon: ClipboardCheck, title: 'Accountability', desc: 'All activities are recorded, monitored and reported to the community.' },
  { icon: Users, title: 'Community Impact', desc: 'Resources reach verified people who need them, and impact is published.' }
]

const steps = [
  { icon: Search, title: 'Identify Need', desc: 'Needs are identified through kebele offices and community reports.' },
  { icon: ShieldCheck, title: 'Verify', desc: 'Requests pass kebele verification, woreda review and city approval.' },
  { icon: HandCoins, title: 'Donate', desc: 'Verified projects open to public support with full transparency.' },
  { icon: Truck, title: 'Deliver & Track', desc: 'Support is distributed and tracked until delivery is confirmed.' }
]

const categories = ['All', 'Education', 'Health', 'Food', 'Housing', 'Emergency', 'Community']

const howItWorksDiagram = [
  { icon: Users2, label: 'Donors' },
  { icon: ShieldCheck, label: 'Government Verification' },
  { icon: Target, label: 'Community Needs' },
  { icon: HandCoins, label: 'Transparent Distribution' }
]

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    projectService.listProjects({ category, perPage: 6 }).then((res) => {
      if (active) {
        setFeatured(res.items)
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [category])

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-blob hero-blob-1" aria-hidden="true" />
        <div className="hero-blob hero-blob-2" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-badge anim-fade-down">
              <Sparkles size={15} /> Adama Community Support Platform
            </span>
            <h1 className="anim-fade-up" style={{ animationDelay: '0.08s' }}>
              Together, We Can <span className="highlight">Make a Difference.</span>
            </h1>
            <p className="hero-sub anim-fade-up" style={{ animationDelay: '0.16s' }}>
              Connecting compassionate donors with verified community needs through a
              transparent and accountable digital platform.
            </p>
            <div className="hero-actions anim-fade-up" style={{ animationDelay: '0.24s' }}>
              <Link to="/projects" className="btn btn-primary btn-lg">
                Explore Projects <ArrowRight size={19} />
              </Link>
              <Link to="/about#how-it-works" className="btn btn-white btn-lg">
                How It Works
              </Link>
            </div>
            <div className="hero-trust anim-fade-up" style={{ animationDelay: '0.32s' }}>
              <span className="hero-trust-item">
                <BadgeCheck size={18} /> Verified by Adama City Administration
              </span>
              <span className="hero-trust-item">
                <ShieldCheck size={18} /> 100% transparent tracking
              </span>
            </div>
          </div>

          <div className="hero-visual anim-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="hero-composition">
              <div className="hero-main-card">
                <img src={svgImage({ title: 'Community support in action', category: 'community', seed: 'hero' })} alt="Community members receiving support in Adama" />
                <div className="hero-main-card-foot">
                  <div className="flex align-center gap-1">
                    <span className="avatar avatar-lg">12</span>
                    <div>
                      <strong>Families Supported</strong>
                      <div className="text-small text-secondary">This month · Woreda 03</div>
                    </div>
                  </div>
                  <div className="hero-progress">
                    <div className="progress">
                      <div className="progress-bar" style={{ width: '72%' }} />
                    </div>
                    <span className="text-small text-secondary">72% of July target</span>
                  </div>
                </div>
              </div>
              {heroCards.map((c, i) => (
                <div key={c.title} className={`hero-float-card ${c.pos}`} style={{ animationDelay: `${i * 1.2}s` }}>
                  <span className="hero-float-icon">
                    <c.icon size={20} />
                  </span>
                  <div>
                    <strong>{c.title}</strong>
                    <div className="text-small text-secondary">{c.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="stats-band">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <StatCard key={i} {...s} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT / PILLARS ===== */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionTitle
              center
              eyebrow="About We Donate"
              title="Building a More Connected and Caring Adama"
              subtitle="We Donate is the official community support platform of Adama City Administration — connecting people who want to help with verified community needs."
            />
          </Reveal>

          <div className="flow-diagram">
            {howItWorksDiagram.map((f, i) => (
              <div key={f.label} className="flow-node-wrap">
                <div className="flow-node">
                  <f.icon size={26} />
                  <span>{f.label}</span>
                </div>
                {i < howItWorksDiagram.length - 1 && <ArrowRight className="flow-arrow" size={22} />}
              </div>
            ))}
          </div>

          <div className="value-pillars mt-5">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="pillar">
                  <span className="pillar-icon">
                    <p.icon size={28} />
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section section-tint" id="how-it-works">
        <div className="container">
          <Reveal>
            <SectionTitle
              center
              eyebrow="How It Works"
              title="From Need to Impact in Four Steps"
              subtitle="Every project follows a transparent workflow so your help reaches the right people."
            />
          </Reveal>
          <div className="process-steps">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="card process-step">
                  <span className="process-step-num">0{i + 1}</span>
                  <span className="process-step-icon">
                    <s.icon size={28} />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="flex align-center justify-between flex-wrap gap-3 section-projects-head">
              <SectionTitle
                eyebrow="Verified Projects"
                title="Support a Community Project"
                subtitle="Discover verified needs and help create meaningful change."
              />
              <Link to="/projects" className="btn btn-ghost">
                View All Projects <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>

          <div className="filter-tabs mb-4" role="tablist" aria-label="Project categories">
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

          {loading ? (
            <div className="grid grid-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card">
                  <div className="skeleton" style={{ height: 190 }} />
                  <div style={{ padding: 20 }}>
                    <div className="skeleton" style={{ height: 18, marginBottom: 10 }} />
                    <div className="skeleton" style={{ height: 13, marginBottom: 8 }} />
                    <div className="skeleton" style={{ height: 13, marginBottom: 16 }} />
                    <div className="skeleton" style={{ height: 36 }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-3">
              {featured.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-copy">
              <h2>Your Small Act Can Change a Life</h2>
              <p>
                Join hundreds of Adama residents and diaspora Ethiopians supporting verified
                community needs — education, health, food, housing and more.
              </p>
              <div className="cta-actions">
                <Link to="/signup" className="btn btn-accent btn-lg">
                  Get Started <ArrowRight size={19} />
                </Link>
                <Link to="/contact" className="btn btn-outline-light btn-lg">
                  Become a Partner
                </Link>
              </div>
            </div>
            <div className="cta-stats">
              {[
                { icon: Users, label: 'Active Donors', value: '120+' },
                { icon: HandCoins, label: 'Donations', value: 'ETB 8.5M' },
                { icon: Activity, label: 'Verified Projects', value: '350+' }
              ].map((s) => (
                <div key={s.label} className="cta-stat">
                  <s.icon size={22} />
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
