import { useNavigate } from 'react-router-dom'
import StatusBadge from '../../../components/ui/StatusBadge.jsx'
import DataTable from '../../../components/ui/DataTable.jsx'

const ROWS_ENT = [
  ['ENT-001', 'AssurSwap', 'Assurance', 'RDC', 'Kinshasa', 'actif'],
  ['ENT-002', 'Samsung RDC', 'Électronique', 'RDC', 'Kinshasa', 'actif'],
]

export default function ListePartenairesEntPage() {
  const navigate = useNavigate()
  const rows = ROWS_ENT.map(([id, nom, secteur, pays, ville, status]) => [
    id, <strong>{nom}</strong>, secteur, pays, ville,
    <StatusBadge status={status} />,
    <span style={{ display: 'flex', gap: 4 }}>
      <button className="act-btn"><i className="fas fa-eye" /></button>
      <button className="act-btn"><i className="fas fa-edit" /></button>
      <button className="act-btn del"><i className="fas fa-trash" /></button>
    </span>
  ])

  return (
    <div>
      <div className="fp-hdr fu"><div className="fp-title">Partenaires Entreprises</div><div className="fp-sub">Gestion et suivi</div></div>
      <DataTable
        title="Partenaires Entreprises"
        headers={['ID', 'Enseigne', 'Secteur', 'Pays', 'Ville', 'Statut', 'Actions']}
        rows={rows}
        onAdd={() => navigate('/backoffice/partenaires/ent/creer')}
      />
    </div>
  )
}
