import { useEffect, useState } from 'react'
import { Download, Printer, ShieldCheck } from 'lucide-react'
import { donationService } from '../../services'
import { DashHeading, Panel } from '../portalShared'
import Loading from '../../components/Loading'
import { useToast } from '../../context/ToastContext'

export default function DonorReceipts() {
  const [receipts, setReceipts] = useState(null)
  const toast = useToast()

  useEffect(() => {
    donationService.listReceipts().then(setReceipts)
  }, [])

  if (!receipts) return <Loading title="Loading your receipts…" />

  return (
    <>
      <DashHeading
        title="Receipts"
        greeting="Download official receipts for your donations."
      />

      <Panel title="Tax-Deductible Receipts" subtitle={`${receipts.length} receipts available`}>
        <div className="receipt-list">
          {receipts.map((r) => (
            <div key={r.receiptNo} className="receipt-row card">
              <span className="receipt-icon">
                <ShieldCheck size={22} />
              </span>
              <div className="flex-1" style={{ minWidth: 0 }}>
                <div className="font-semibold">{r.project}</div>
                <div className="text-small text-secondary">
                  {r.receiptNo} · {r.date}
                </div>
              </div>
              <div className="text-right hide-mobile">
                <div className="font-bold">ETB {r.amount.toLocaleString()}</div>
                <span className="text-small text-secondary">{r.method}</span>
              </div>
              <span className={`badge ${r.taxDeductible ? 'badge-success' : 'badge-neutral'}`}>
                {r.taxDeductible ? 'Tax Deductible' : 'Receipt'}
              </span>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => toast.success('Receipt ready', `${r.receiptNo} download started.`)}
              >
                <Download size={15} /> PDF
              </button>
            </div>
          ))}
        </div>
      </Panel>
    </>
  )
}
