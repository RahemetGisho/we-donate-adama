export default function StatusPill({ status }) {
  const cls = 'status-' + status.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return <span className={`status-pill ${cls}`}>{status}</span>
}
