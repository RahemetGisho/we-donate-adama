import { useState } from 'react'
import { Plus, Pencil, Trash2, Eye } from 'lucide-react'
import { news } from '../../data/news'
import { DashHeading, Panel } from '../portalShared'
import ConfirmDialog from '../../components/ConfirmDialog'
import { useToast } from '../../context/ToastContext'

export default function AdminNews() {
  const [rows, setRows] = useState(news)
  const [confirm, setConfirm] = useState(null)
  const toast = useToast()

  return (
    <>
      <DashHeading
        title="News Management"
        greeting="Publish and manage platform news and updates."
        actions={
          <button className="btn btn-primary btn-sm" onClick={() => toast.info('News editor', 'News editor coming soon.')}>
            <Plus size={16} /> New Article
          </button>
        }
      />

      <Panel title="Published Articles" subtitle={`${rows.length} articles published`}>
        <div className="news-manage-list">
          {rows.map((n) => (
            <div key={n.id} className="news-manage-row">
              <img src={n.image} alt="" />
              <div className="flex-1" style={{ minWidth: 0 }}>
                <div className="font-semibold">{n.title}</div>
                <div className="text-small text-secondary">
                  {n.category} · {n.date} · {n.readMinutes} min read
                </div>
              </div>
              <span className="badge badge-success">Published</span>
              <div className="flex gap-1">
                <button className="icon-btn" style={{ width: 34, height: 34 }} aria-label={`Preview ${n.title}`} onClick={() => window.open(`/news/${n.slug}`, '_blank')}>
                  <Eye size={16} />
                </button>
                <button className="icon-btn" style={{ width: 34, height: 34 }} aria-label={`Edit ${n.title}`} onClick={() => toast.info('Edit', 'Article editor coming soon.')}>
                  <Pencil size={16} />
                </button>
                <button
                  className="icon-btn"
                  style={{ width: 34, height: 34, color: 'var(--danger)' }}
                  aria-label={`Delete ${n.title}`}
                  onClick={() => setConfirm({ id: n.id, title: n.title })}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <ConfirmDialog
        open={!!confirm}
        title="Delete article?"
        message={`"${confirm?.title}" will be permanently removed from the site.`}
        confirmLabel="Delete"
        danger
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          setRows((rs) => rs.filter((r) => r.id !== confirm.id))
          toast.success('Article deleted', `${confirm.title} was removed.`)
          setConfirm(null)
        }}
      />
    </>
  )
}
