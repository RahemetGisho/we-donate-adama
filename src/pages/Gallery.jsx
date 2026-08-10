import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import GalleryCard from '../components/GalleryCard'
import Lightbox from '../components/Lightbox'
import { gallery, galleryCategories } from '../data/gallery'

export default function Gallery() {
  const [category, setCategory] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const items = category === 'All' ? gallery : gallery.filter((g) => g.category === category)

  return (
    <>
      <PageHeader
        title="Gallery"
        subtitle="Moments from verification visits, distributions and community events across Adama."
      />

      <section className="section">
        <div className="container">
          <div className="filter-tabs mb-4" role="tablist" aria-label="Gallery categories">
            {galleryCategories.map((c) => (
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

          <div className="gallery-grid">
            {items.map((g, i) => (
              <GalleryCard key={g.id} item={g} index={i} onOpen={(item) => setLightbox({ item, index: i })} />
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <Lightbox
          items={items}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onIndexChange={(idx) => setLightbox({ item: items[idx], index: idx })}
        />
      )}
    </>
  )
}
