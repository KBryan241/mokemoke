import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

const MENU = {
  moke: [
    { group: 'Analytique', items: [
      { to: '/backoffice/dashboard', icon: 'fa-chart-pie', label: 'Dashboard Admin' },
    ]},
    { group: 'Gestion Crédit', items: [
      { to: '/backoffice/nouveau-dossier', icon: 'fa-file-medical', label: 'Nouveau Dossier' },
      { to: '/backoffice/dossiers', icon: 'fa-folder-tree', label: 'Liste Dossiers' },
      { to: '/backoffice/mandat', icon: 'fa-file-signature', label: 'Editer Mandat' },
    ]},
    { group: 'Partenaires', items: [
      { to: '/backoffice/partenaires/fin/creer', icon: 'fa-university', label: 'Créer Partenaire Fin' },
      { to: '/backoffice/partenaires/ent/creer', icon: 'fa-building', label: 'Créer Partenaire Ent' },
      { to: '/backoffice/partenaires/fin', icon: 'fa-list-check', label: 'Liste Partenaires Fin' },
      { to: '/backoffice/partenaires/ent', icon: 'fa-list-ul', label: 'Liste Partenaires Ent' },
    ]},
    { group: 'Équipe', items: [
      { to: '/backoffice/agents/creer', icon: 'fa-user-plus', label: 'Créer Agent' },
      { to: '/backoffice/agents', icon: 'fa-users-gear', label: 'Liste Agents' },
    ]},
    { group: 'Système', items: [
      { to: '/backoffice/parametres', icon: 'fa-cog', label: 'Paramètres' },
    ]},
  ],
  partenaire: [
    { group: 'Activité', items: [
      { to: '/backoffice/dashboard', icon: 'fa-chart-line', label: 'Dashboard Business' },
      { to: '/backoffice/nouveau-dossier', icon: 'fa-file-circle-plus', label: 'Nouveau Dossier' },
      { to: '/backoffice/dossiers', icon: 'fa-folder-tree', label: 'Liste Dossiers' },
      { to: '/backoffice/mandat', icon: 'fa-file-signature', label: 'Editer Mandat' },
    ]},
    { group: 'Équipe', items: [
      { to: '/backoffice/agents/creer', icon: 'fa-user-plus', label: 'Créer Agent' },
      { to: '/backoffice/agents', icon: 'fa-users', label: 'Liste Agents' },
    ]},
    { group: 'Système', items: [
      { to: '/backoffice/parametres', icon: 'fa-cog', label: 'Paramètres' },
    ]},
  ],
  banque: [
    { group: 'Activité', items: [
      { to: '/backoffice/dashboard', icon: 'fa-university', label: 'Dashboard Banque' },
      { to: '/backoffice/dossiers', icon: 'fa-folder-open', label: 'Liste Dossiers' },
    ]},
    { group: 'Équipe', items: [
      { to: '/backoffice/agents/creer', icon: 'fa-user-shield', label: 'Créer Agent' },
      { to: '/backoffice/agents', icon: 'fa-users-gear', label: 'Liste Agents' },
    ]},
    { group: 'Système', items: [
      { to: '/backoffice/parametres', icon: 'fa-cog', label: 'Paramètres' },
    ]},
  ],
}

const ROLE_LABEL = {
  moke: 'Administration Centrale',
  partenaire: 'Portail Partenaire',
  banque: 'Interface Bancaire',
}

export default function Sidebar() {
  const { user, role, logout } = useAuth()
  const navigate = useNavigate()
  const groups = MENU[role] || MENU.moke

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-logo">mokémoké</span>
        <span className="sidebar-badge">{ROLE_LABEL[role] || 'Administration'}</span>
      </div>

      <nav className="sidebar-nav">
        {groups.map(({ group, items }) => (
          <div key={group}>
            <span className="nav-group-label">{group}</span>
            {items.map(({ to, icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              >
                <i className={`fas ${icon}`} style={{ width: 18, textAlign: 'center', fontSize: '.75rem', flexShrink: 0 }} />
                <span style={{ fontSize: '.8rem', textTransform: 'uppercase', letterSpacing: '.04em' }}>{label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="s-avatar">{user?.username?.slice(0, 2).toUpperCase() || 'MK'}</div>
          <div>
            <div className="s-name">{user?.username || 'Admin'}</div>
            <div className="s-role">{ROLE_LABEL[role] || ''}</div>
          </div>
        </div>
        <button className="sidebar-logout" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt" />
          &nbsp;Déconnexion
        </button>
      </div>
    </aside>
  )
}
