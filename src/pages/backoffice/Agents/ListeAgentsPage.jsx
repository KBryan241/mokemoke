import { useNavigate } from 'react-router-dom'
import StatusBadge from '../../../components/ui/StatusBadge.jsx'
import DataTable from '../../../components/ui/DataTable.jsx'

const ROWS = [
  ['AGT-001', 'f.okongo', 'Superviseur', 'Okongo', 'Franck', 'actif'],
  ['AGT-002', 'm.kone', 'Agent Terrain', 'Koné', 'Marie', 'actif'],
]

export default function ListeAgentsPage() {
  const navigate = useNavigate()
  const rows = ROWS.map(([id, username, role, nom, prenom, status]) => [
    id, username, role, nom, prenom,
    <StatusBadge status={status} />,
    <span style={{ display: 'flex', gap: 4 }}>
      <button className="act-btn"><i className="fas fa-eye" /></button>
      <button className="act-btn"><i className="fas fa-edit" /></button>
      <button className="act-btn del"><i className="fas fa-trash" /></button>
    </span>
  ])

  return (
    <div>
      <div className="fp-hdr fu"><div className="fp-title">Agents MokéMoké</div><div className="fp-sub">Gestion et suivi</div></div>
      <DataTable title="Agents" headers={['ID','Username','Rôle','Nom','Prénom','Statut','Actions']} rows={rows} onAdd={() => navigate('/backoffice/agents/creer')} />
    </div>
  )
}
