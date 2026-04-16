export default function CreerPartenairesEntPage() {
  return (
    <div className="fp">
      <div className="fp-hdr fu">
        <div className="fp-title">Créer un Partenaire Entreprise</div>
        <div className="fp-sub">Remplissez les informations pour configurer le compte partenaire</div>
      </div>

      <div className="fs fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--amber)' }}><i className="fas fa-id-badge" /></div>
          <div><div className="s-ttl">Identifiants du compte</div></div>
        </div>
        <div className="fg">
          <div><label className="fl-lbl">ID Partenaire</label><input className="fi" defaultValue="ENT-2026-0045" readOnly style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--brand)', cursor: 'not-allowed', opacity: .8 }} /></div>
          <div><label className="fl-lbl">Username</label><input className="fi" placeholder="Ex: samsung_rdc" required /></div>
          <div><label className="fl-lbl">Type Profil</label><input className="fi" defaultValue="Super Admin" readOnly style={{ cursor: 'not-allowed', opacity: .7, fontWeight: 600 }} /></div>
        </div>
      </div>

      <div className="fs fu2" style={{ marginTop: 16 }}>
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--brand)' }}><i className="fas fa-briefcase" /></div>
          <div><div className="s-ttl">Informations de l'entreprise</div></div>
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Nom / Enseigne</label><input className="fi" placeholder="Nom officiel de l'entreprise" required /></div>
          <div>
            <label className="fl-lbl">Secteur d'activité</label>
            <select className="fi">
              <option value="" disabled>Choisir un secteur...</option>
              <option>Commerce de détail</option>
              <option>Électronique / Informatique</option>
              <option>Automobile</option>
              <option>Assurance</option>
              <option>Énergie / Solaire</option>
            </select>
          </div>
          <div><label className="fl-lbl">Pays</label><input className="fi" placeholder="Ex: RDC" /></div>
          <div><label className="fl-lbl">Ville</label><input className="fi" placeholder="Ex: Kinshasa" /></div>
          <div><label className="fl-lbl">Commune</label><input className="fi" placeholder="Ex: Lemba" /></div>
          <div><label className="fl-lbl">Contact (Téléphone)</label><input className="fi" type="tel" placeholder="+243..." required /></div>
          <div><label className="fl-lbl">Mail</label><input className="fi" type="email" placeholder="contact@entreprise.com" required /></div>
          <div className="s2"><label className="fl-lbl">Adresse Physique</label><input className="fi" placeholder="N°, Avenue, Quartier..." /></div>
        </div>
      </div>

      <div className="fs fu2" style={{ marginTop: 16 }}>
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--sky)' }}><i className="fas fa-landmark" /></div>
          <div><div className="s-ttl">Information de Règlement</div></div>
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Banque de l'Entreprise</label><input className="fi" placeholder="Ex: Rawbank" /></div>
          <div><label className="fl-lbl">RIB (Coordonnées bancaires)</label><input className="fi" placeholder="Code / Guichet / Compte / Clé" style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--brand)' }} /></div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
        <button className="sub-btn fu3" style={{ flex: 1 }}>
          <i className="fas fa-check-circle" style={{ marginRight: 8 }} />
          Enregistrer le Partenaire Entreprise
        </button>
      </div>
    </div>
  )
}
