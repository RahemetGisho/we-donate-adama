import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Clock } from 'lucide-react'

export default function NewsCard({ article, featured = false, index = 0 }) {
  if (featured) {
    return (
      <article className="featured-news card anim-fade-up">
        <div className="featured-news-media">
          <img src={article.image} alt={article.title} />
          <span className="badge badge-accent featured-badge">{article.category}</span>
        </div>
        <div className="featured-news-body">
          <div className="news-meta">
            <span>
              <CalendarDays size={14} /> {article.date}
            </span>
            <span>
              <Clock size={14} /> {article.readMinutes} min read
            </span>
          </div>
          <h2>
            <Link to={`/news/${article.slug}`}>{article.title}</Link>
          </h2>
          <p>{article.summary}</p>
          <Link to={`/news/${article.slug}`} className="btn btn-ghost">
            Read Full Story <ArrowRight size={16} />
          </Link>
        </div>
      </article>
    )
  }

  return (
    <article className="card card-hover news-card anim-fade-up" style={{ animationDelay: `${Math.min(index * 80, 400)}ms` }}>
      <div className="news-card-media">
        <img src={article.image} alt={article.title} loading="lazy" />
        <span className="badge badge-primary">{article.category}</span>
      </div>
      <div className="news-card-body">
        <div className="news-meta">
          <span>
            <CalendarDays size={13} /> {article.date}
          </span>
        </div>
        <h3>
          <Link to={`/news/${article.slug}`}>{article.title}</Link>
        </h3>
        <p>{article.summary}</p>
        <Link to={`/news/${article.slug}`} className="btn-link">
          Read More <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  )
}
