import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { CalendarDays, User, Clock, ArrowLeft, ChevronRight, Share2, BadgeCheck } from 'lucide-react'
import { news, getNewsBySlug } from '../data/news'
import NewsCard from '../components/NewsCard'
import { useToast } from '../context/ToastContext'
import { PageLoading } from '../components/Loading'

export default function NewsDetails() {
  const { slug } = useParams()
  const [article, setArticle] = useState(null)
  const navigate = useNavigate()
  const toast = useToast()

  useEffect(() => {
    const a = getNewsBySlug(slug)
    if (!a) {
      navigate('/news', { replace: true })
      return
    }
    setArticle(a)
  }, [slug, navigate])

  if (!article) return <PageLoading />

  const related = news.filter((n) => n.id !== article.id).slice(0, 3)
  const paragraphs = article.content.split('\n')

  const share = () => {
    navigator.clipboard?.writeText(window.location.href).then(() => {
      toast.success('Link copied', 'Article link copied to your clipboard.')
    })
  }

  return (
    <>
      <div className="project-detail-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight className="sep" size={14} />
            <Link to="/news">News</Link>
            <ChevronRight className="sep" size={14} />
            <span className="current">{article.title}</span>
          </nav>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <Link to="/news" className="btn-link mb-4">
            <ArrowLeft size={16} /> Back to News
          </Link>

          <article className="news-detail-body">
            <div className="mb-3">
              <span className="badge badge-accent">{article.category}</span>
            </div>
            <h1 style={{ fontSize: 'clamp(1.6rem, 3.4vw, 2.4rem)' }}>{article.title}</h1>
            <div className="news-meta mt-3 mb-4">
              <span>
                <CalendarDays size={15} /> {article.date}
              </span>
              <span>
                <User size={15} /> {article.author}
              </span>
              <span>
                <Clock size={15} /> {article.readMinutes} min read
              </span>
            </div>
            <div className="flex align-center gap-2 mb-4">
              <span className="badge badge-success">
                <BadgeCheck size={13} /> Official platform update
              </span>
              <button className="btn-link" onClick={share}>
                <Share2 size={15} /> Share
              </button>
            </div>
          </article>

          <img src={article.image} alt={article.title} className="news-detail-hero-img" />

          <div className="news-detail-body">
            {paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'first-para' : ''}>
                {p}
              </p>
            ))}
          </div>

          <div className="mt-5">
            <h2 style={{ fontSize: '1.4rem', marginBottom: 24 }}>More News</h2>
            <div className="grid grid-3">
              {related.map((n, i) => (
                <NewsCard key={n.id} article={n} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
