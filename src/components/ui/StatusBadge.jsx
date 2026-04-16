// status: 'actif' | 'attente' | 'refuse'
export default function StatusBadge({ status }) {
  const labels = { actif: 'Actif', attente: 'En attente', refuse: 'Refusé' }
  return <span className={`badge ${status}`}>{labels[status] || status}</span>
}
