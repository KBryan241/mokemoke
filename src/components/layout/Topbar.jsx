import { useLocation } from 'react-router-dom'

const TITLES = {
  '/backoffice/dashboard':              ['Back Office', 'Dashboard'],
  '/backoffice/nouveau-dossier':        ['Gestion Crédit', 'Nouveau Dossier'],
  '/backoffice/dossiers':               ['Gestion Crédit', 'Liste Dossiers'],
  '/backoffice/mandat':                 ['Gestion Crédit', 'Editer Mandat'],
  '/backoffice/partenaires/fin':        ['Partenaires', 'Partenaires Financiers'],
  '/backoffice/partenaires/fin/creer':  ['Partenaires', 'Créer Partenaire Fin'],
  '/backoffice/partenaires/ent':        ['Partenaires', 'Partenaires Entreprises'],
  '/backoffice/partenaires/ent/creer':  ['Partenaires', 'Créer Partenaire Ent'],
  '/backoffice/agents':                 ['Équipe', 'Liste Agents'],
  '/backoffice/agents/creer':           ['Équipe', 'Créer Agent'],
  '/backoffice/parametres':             ['Système', 'Paramètres'],
}

export default function Topbar() {
  const { pathname } = useLocation()
  const [parent, current] = TITLES[pathname] || ['Back Office', 'Dashboard']

  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span className="bc-parent">{parent}</span>
        <span className="bc-sep">/</span>
        <span className="bc-current">{current}</span>
      </div>
      <div className="topbar-right">
        <div className="date-range">
          <input type="date" />
          <span style={{ color: 'var(--text-faint)', fontSize: '.8rem' }}>au</span>
          <input type="date" />
        </div>
        <div className="t-avatar">MK</div>
      </div>
    </header>
  )
}
