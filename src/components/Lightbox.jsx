import { useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ items, index, onClose, onIndexChange }) {
  const [current, setCurrent] = useState(index)

  useEffect(() => {
    setCurrent(index)
  }, [index])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [items.length])

  const move = (dir) => {
    setCurrent((c) => (c + dir + items.length) % items.length)
    onIndexChange((c + dir + items.length) % items.length)
  }

  const item = items[current]

  return (
    <div className="lightbox-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close lightbox">
        <X size={22} />
      </button>
      <button
        className="lightbox-nav prev"
        onClick={(e) => {
          e.stopPropagation()
          move(-1)
        }}
        aria-label="Previous image"
      >
        <ChevronLeft size={28} />
      </button>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img src={item.image} alt={item.title} />
        <div className="lightbox-caption">
          <div>
            <h3>{item.title}</h3>
            <p>
              {item.date} · {item.location} · {item.category}
            </p>
          </div>
          <span>
            {current + 1} / {items.length}
          </span>
        </div>
      </div>
      <button
        className="lightbox-nav next"
        onClick={(e) => {
          e.stopPropagation()
          move(1)
        }}
        aria-label="Next image"
      >
        <ChevronRight size={28} />
      </button>
    </div>
  )
}
