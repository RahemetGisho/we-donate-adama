import { Link } from 'react-router-dom'
import {
  Compass, Eye, HeartHandshake, ShieldCheck, Scale, Users, Lock, Lightbulb,
  ArrowRight, Search, ClipboardCheck, CheckCircle2, HandCoins, Truck, Award
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SectionTitle from '../components/SectionTitle'
import { Reveal } from '../hooks/useReveal'

const values = [
  { icon: Eye, title: 'Transparency', desc: 'Open records for every donation and distribution.' },
  { icon: ShieldCheck, title: 'Accountability', desc: 'Every birr is documented and reported.' },
  { icon: Scale, title: 'Fairness', desc: 'Needs are assessed with equity and dignity.' },
  { icon: Users, title: 'Community', desc: 'Powered by people helping people.' },
  { icon: Lock, title: 'Trust', desc: 'Verification at every stage builds confidence.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'Digital tools for civic service and impact.' }
]

const timeline = [
  { icon: Search, title: 'Community Need', desc: 'A need is identified by a kebele office or community report.' },
  { icon: ShieldCheck, title: 'Verification', desc: 'The need is verified by kebele administration and social workers.' },
  { icon: ClipboardCheck, title: 'Approval', desc: 'Woreda review followed by Adama City Administration approval.' },
  { icon: HandCoins, title: 'Donation', desc: 'Approved requests open for public support on the platform.' },
  { icon: Truck, title: 'Distribution', desc: 'Verified beneficiaries receive support with recorded handover.' },
  { icon: Award, title: 'Impact', desc: 'Completion and impact reports are published for all to see.' }
]

const whyList = [
  'Verified needs — only requests approved by the city administration reach the marketplace.',
  'Full traceability — from donation to distribution, every step is recorded.',
  'Zero middlemen — resources go directly to identified community needs.',
  'Public accountability — impact reports are open to every donor.',
  'One platform — donors, beneficiaries, volunteers and partners in one trusted space.'
]

export default function About() {
  return (
    <>
      <PageHeader
        title="About We Donate"
        subtitle="The official community support and charity management platform of Adama City Administration."
      />

      {/* Mission & Vision */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            <Reveal>
              <div className="mission-card">
                <span className="mission-icon primary">
                  <Compass size={26} />
                </span>
                <h2>Our Mission</h2>
                <p>
                  To connect compassionate donors with verified community needs in Adama through
                  a transparent, accountable and accessible digital platform — ensuring that help
                  reaches the people who genuinely need it, with dignity and fairness.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="mission-card">
                <span className="mission-icon secondary">
                  <Eye size={26} />
                </span>
                <h2>Our Vision</h2>
                <p>
                  A connected and caring Adama where no community need goes unnoticed —
                  where technology, government verification and community generosity work
                  together to build a stronger, more resilient city for everyone.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why We Donate */}
      <section className="section section-tint">
        <div className="container">
          <div className="why-grid">
            <Reveal>
              <div>
                <SectionTitle
                  eyebrow="Why We Donate?"
                  title="Trust Is Built Into Every Step"
                />
                <ul className="why-list">
                  {whyList.map((w, i) => (
                    <li key={i}>
                      <CheckCircle2 size={20} className="text-success" />
                      {w}
                    </li>
                  ))}
                </ul>
                <Link to="/signup" className="btn btn-primary mt-4">
                  Get Involved <ArrowRight size={18} />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="verify-card">
                <span className="verify-stamp">
                  <ShieldCheck size={34} />
                </span>
                <h3>Verified by Adama City Administration</h3>
                <p>
                  Only requests that pass the full verification workflow appear publicly.
                  Each approved project displays its verification badge and date.
                </p>
                <div className="verify-flow">
                  <span>Kebele</span>
                  <ArrowRight size={14} />
                  <span>Woreda</span>
                  <ArrowRight size={14} />
                  <span>City Admin</span>
                  <ArrowRight size={14} />
                  <span>Published</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How We Work — timeline */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionTitle
              center
              eyebrow="How We Work"
              title="The Community Support Journey"
              subtitle="Every request follows a clear, verified path before it reaches the marketplace."
            />
          </Reveal>
          <div className="timeline-grid">
            {timeline.map((t, i) => (
              <Reveal key={t.title} delay={i * 90}>
                <div className="card timeline-card">
                  <span className="timeline-card-icon">
                    <t.icon size={24} />
                  </span>
                  <span className="timeline-card-num">0{i + 1}</span>
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-soft">
        <div className="container">
          <Reveal>
            <SectionTitle
              center
              eyebrow="Our Values"
              title="The Principles That Guide Us"
            />
          </Reveal>
          <div className="value-pillars">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <div className="pillar">
                  <span className="pillar-icon">
                    <v.icon size={26} />
                  </span>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
