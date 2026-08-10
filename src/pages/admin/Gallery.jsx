import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { gallery } from '../../data/gallery'
import { DashHeading, Panel } from '../portalShared'
import ConfirmDialog from '../../components/ConfirmDialog'
import { useToast } from '../../context/ToastContext'

export default function AdminGallery() {
  const [items, setItems] = useState(gallery)
  const [confirm, setConfirm] = useState(null)
  const toast = useToast()

  return (
    <>
      <DashHeading
        title="Gallery Management"
        greeting="Manage community photos and distribution records."
        actions={
          <button className="btn btn-primary btn-sm" onClick={() => toast.info('Upload', 'Image upload coming soon.')}>
            <Plus size={16} /> Upload Image
          </button>
        }
      />

      <Panel title="Gallery Images" subtitle={`${items.length} images in the gallery`}>
        <div className="admin-gallery-grid">
          {items.map((g) => (
            <div key={g.id} className="admin-gallery-item">
              <img src={g.image} alt={g.title} />
              <div className="admin-gallery-overlay">
                <div>
                  <strong>{g.title}</strong>
                  <span className="text-small">{g.category} · {g.date}</span>
                </div>
                <button
                  className="icon-btn"
                  style={{ width: 32, height: 32, background: 'rgba(255,255,255,0.15)', color: '#fff' }}
                  aria-label={`Remove ${g.title}`}
                  onClick={() => setConfirm({ id: g.id, title: g.title })}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <ConfirmDialog
        open={!!confirm}
        title="Remove image?"
        message={`"${confirm?.title}" will be removed from the gallery.`}
        confirmLabel="Remove"
        danger
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          setItems((rs) => rs.filter((r) => r.id !== confirm.id))
          toast.success('Image removed', `${confirm.title} was removed from the gallery.`)
          setConfirm(null)
        }}
      />
    </>
  )
}
