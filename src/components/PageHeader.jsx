import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function PageHeader({ title, subtitle, crumb }) {
  return (
    <div className="page-hero">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumb && (
            <>
              <ChevronRight className="sep" size={14} aria-hidden="true" />
              <Link to={crumb.to}>{crumb.label}</Link>
            </>
          )}
          <ChevronRight className="sep" size={14} aria-hidden="true" />
          <span className="current">{title}</span>
        </nav>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  )
}
