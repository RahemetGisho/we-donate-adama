import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import NewsCard from '../components/NewsCard'
import { news } from '../data/news'

export default function News() {
  const [featured, ...rest] = news

  return (
    <>
      <PageHeader
        title="News & Updates"
        subtitle="Latest updates from We Donate and the Adama community support program."
      />

      <section className="section">
        <div className="container">
          <NewsCard article={featured} featured />

          <div className="grid grid-3">
            {rest.map((n, i) => (
              <NewsCard key={n.id} article={n} index={i} />
            ))}
          </div>

          <div className="newsletter-card mt-5">
            <div>
              <h3>Stay informed about community impact</h3>
              <p className="text-small text-secondary">
                Get project updates, impact stories and distribution reports in your inbox.
              </p>
            </div>
            <form
              className="newsletter-form"
              onSubmit={(e) => {
                e.preventDefault()
                alert('Thank you for subscribing to We Donate updates!')
              }}
            >
              <input type="email" placeholder="Your email address" aria-label="Email address" required />
              <button type="submit" className="btn btn-primary">
                Subscribe <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
