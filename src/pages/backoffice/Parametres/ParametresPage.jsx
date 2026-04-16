export default function ParametresPage() {
  return (
    <div className="fp" style={{ maxWidth: 480 }}>
      <div className="fp-hdr fu"><div className="fp-title">Paramètres de sécurité</div><div className="fp-sub">Modifier vos identifiants</div></div>
      <div className="fs fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--text-muted)' }}><i className="fas fa-lock" /></div>
          <div><div className="s-ttl">Changer les credentials</div></div>
        </div>
        <div className="fl">
          <div><label className="fl-lbl">Username</label><input className="fi" placeholder="Modifier l'identifiant" /></div>
          <div><label className="fl-lbl">Ancien mot de passe</label><input className="fi" type="password" /></div>
          <div><label className="fl-lbl">Nouveau mot de passe</label><input className="fi" type="password" /></div>
        </div>
      </div>
      <button className="sub-btn fu3" style={{ background: '#13122a' }}>
        <i className="fas fa-save" style={{ marginRight: 8 }} />Sauvegarder
      </button>
    </div>
  )
}
