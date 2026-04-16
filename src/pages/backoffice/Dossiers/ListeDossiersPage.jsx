import StatusBadge from '../../../components/ui/StatusBadge.jsx'
import DataTable from '../../../components/ui/DataTable.jsx'

const ROWS = [
  ['DOS-001', 'Jean Dupont', 'Smartphone Samsung', '1,200,000 CFA', 'BGFI Bank', 'actif'],
  ['DOS-002', 'Marie Koné', 'Réfrigérateur LG',   '450,000 CFA',   'FINCA RDC', 'attente'],
  ['DOS-003', 'Paul Mwamba', 'Panneau Solaire',   '800,000 CFA',   'Rawbank',   'refuse'],
]

export default function ListeDossiersPage() {
  const rows = ROWS.map(([ref, client, objet, montant, banque, status]) => [
    ref, client, objet, montant, banque,
    <StatusBadge status={status} />,
    <button className="act-btn"><i className="fas fa-eye" /></button>
  ])

  return (
    <div>
      <div className="fp-hdr fu"><div className="fp-title">Dossiers de Crédit</div><div className="fp-sub">Gestion et suivi</div></div>
      <DataTable title="Dossiers" headers={['Réf.','Client','Objet','Montant','Banque','Statut','Action']} rows={rows} />
    </div>
  )
}
