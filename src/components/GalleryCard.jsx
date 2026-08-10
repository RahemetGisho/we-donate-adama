import { CalendarDays, MapPin, ZoomIn } from 'lucide-react'

export default function GalleryCard({ item, onOpen, index = 0 }) {
  return (
    <button
      className="gallery-card anim-fade-up"
      onClick={() => onOpen(item)}
      style={{ animationDelay: `${Math.min(index * 60, 400)}ms` }}
      aria-label={`Open image: ${item.title}`}
    >
      <img src={item.image} alt={item.title} loading="lazy" />
      <div className="gallery-overlay">
        <span className="gallery-zoom">
          <ZoomIn size={20} />
        </span>
        <div className="gallery-caption">
          <h4>{item.title}</h4>
          <div className="gallery-meta">
            <span>
              <CalendarDays size={13} /> {item.date}
            </span>
            <span>
              <MapPin size={13} /> {item.location}
            </span>
          </div>
          <span className="badge badge-accent">{item.category}</span>
        </div>
      </div>
    </button>
  )
}
