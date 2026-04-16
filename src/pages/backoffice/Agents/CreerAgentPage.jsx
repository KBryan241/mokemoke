export default function CreerAgentPage() {
  return (
    <div className="fp" style={{ maxWidth: 600 }}>
      <div className="fp-hdr fu"><div className="fp-title">Créer un Agent</div><div className="fp-sub">Ajouter un nouveau membre à l'équipe</div></div>
      <div className="fs fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--emerald)' }}><i className="fas fa-user-plus" /></div>
          <div><div className="s-ttl">Profil de l'agent</div></div>
        </div>
        <div className="fg">
          <div><label className="fl-lbl">ID Agent</label><input className="fi" defaultValue="AGT-2026-XXXX" readOnly style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--brand)', cursor: 'not-allowed', opacity: .8 }} /></div>
          <div>
            <label className="fl-lbl">Rôle</label>
            <select className="fi">
              <option>Agent Terrain</option>
              <option>Agent Validation</option>
              <option>Superviseur</option>
            </select>
          </div>
          <div><label className="fl-lbl">Nom</label><input className="fi" placeholder="Nom de famille" /></div>
          <div><label className="fl-lbl">Prénom</label><input className="fi" placeholder="Prénom" /></div>
          <div><label className="fl-lbl">Username</label><input className="fi" placeholder="identifiant unique" /></div>
          <div><label className="fl-lbl">Mot de passe</label><input className="fi" type="password" placeholder="••••••••" /></div>
        </div>
      </div>
      <button className="sub-btn fu3" style={{ background: 'linear-gradient(135deg,var(--emerald),#34d399)' }}>
        <i className="fas fa-user-check" style={{ marginRight: 8 }} />Créer l'agent
      </button>
    </div>
  )
}
