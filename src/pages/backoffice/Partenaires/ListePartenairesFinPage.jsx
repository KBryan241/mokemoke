import { useNavigate } from 'react-router-dom'
import StatusBadge from '../../../components/ui/StatusBadge.jsx'
import DataTable from '../../../components/ui/DataTable.jsx'

const ROWS_FIN = [
  ['PAR-001', 'Banque', 'BGFI Bank', 'RDC', 'Kinshasa', '+243 89...', 'actif'],
  ['PAR-002', 'Microfinance', 'FINCA RDC', 'RDC', 'Lubumbashi', '+243 97...', 'attente'],
]

export default function ListePartenairesFinPage() {
  const navigate = useNavigate()
  const rows = ROWS_FIN.map(([id, type, nom, pays, ville, contact, status]) => [
    id, type, <strong>{nom}</strong>, pays, ville, contact,
    <StatusBadge status={status} />,
    <span style={{ display: 'flex', gap: 4 }}>
      <button className="act-btn"><i className="fas fa-eye" /></button>
      <button className="act-btn"><i className="fas fa-edit" /></button>
      <button className="act-btn del"><i className="fas fa-trash" /></button>
    </span>
  ])

  return (
    <div>
      <div className="fp-hdr fu"><div className="fp-title">Partenaires Financiers</div><div className="fp-sub">Gestion et suivi</div></div>
      <DataTable
        title="Partenaires Financiers"
        headers={['ID', 'Type', 'Nom', 'Pays', 'Ville', 'Contact', 'Statut', 'Actions']}
        rows={rows}
        onAdd={() => navigate('/backoffice/partenaires/fin/creer')}
        addLabel="Ajouter"
      />
    </div>
  )
}
