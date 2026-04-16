export default function CreerPartenaireFinPage() {
  return (
    <div className="fp">
      <div className="fp-hdr fu">
        <div className="fp-title">Créer un Partenaire Financier</div>
        <div className="fp-sub">Enregistrement d'une nouvelle institution bancaire ou EMF</div>
      </div>

      <div className="fs fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--sky)' }}><i className="fas fa-id-card" /></div>
          <div><div className="s-ttl">Identifiants du dossier</div></div>
        </div>
        <div className="fg">
          <div>
            <label className="fl-lbl">ID Partenaire</label>
            <input className="fi" defaultValue="FIN-2026-XXXX" readOnly style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--brand)', cursor: 'not-allowed', opacity: .8 }} />
          </div>
          <div>
            <label className="fl-lbl">Type de Partenaire</label>
            <select className="fi">
              <option value="" disabled>Choisir...</option>
              <option value="banque">Banque</option>
              <option value="microfinance">Microfinance</option>
            </select>
          </div>
          <div>
            <label className="fl-lbl">Profil Utilisateur</label>
            <input className="fi" defaultValue="Admin" readOnly style={{ cursor: 'not-allowed', opacity: .7, fontWeight: 600 }} />
          </div>
        </div>
      </div>

      <div className="fs fu2" style={{ marginTop: 16 }}>
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--brand)' }}><i className="fas fa-university" /></div>
          <div><div className="s-ttl">Informations de l'institution</div></div>
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Nom / Enseigne</label><input className="fi" placeholder="Ex: BGFI Bank RDC" required /></div>
          <div><label className="fl-lbl">Secteur d'activité</label><input className="fi" defaultValue="Banque et Finance" /></div>
          <div><label className="fl-lbl">Pays</label><input className="fi" placeholder="Ex: RDC" /></div>
          <div><label className="fl-lbl">Ville</label><input className="fi" placeholder="Ex: Kinshasa" /></div>
          <div><label className="fl-lbl">Commune</label><input className="fi" placeholder="Ex: Gombe" /></div>
          <div><label className="fl-lbl">Contact (Tél. / Email)</label><input className="fi" placeholder="+243... / contact@banque.com" required /></div>
          <div className="s2"><label className="fl-lbl">Adresse Physique (Siège)</label><input className="fi" placeholder="N°, Boulevard, Référence..." /></div>
        </div>
      </div>

      <div className="fs fu2" style={{ marginTop: 16 }}>
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--emerald)' }}><i className="fas fa-landmark" /></div>
          <div><div className="s-ttl">Information de Règlement</div></div>
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Banque de Règlement</label><input className="fi" placeholder="Nom de la banque pour les flux" /></div>
          <div className="s2">
            <label className="fl-lbl">RIB du Partenaire (24 caractères)</label>
            <div className="rib-row">
              <input className="fi" placeholder="Code Banque" maxLength={5} />
              <input className="fi" placeholder="Guichet" maxLength={5} />
              <input className="fi" placeholder="N° Compte" maxLength={11} style={{ color: 'var(--brand)', fontWeight: 700 }} />
              <input className="fi" placeholder="Clé" maxLength={2} />
            </div>
          </div>
        </div>
      </div>

      <button className="sub-btn fu3" style={{ marginTop: 24 }}>
        <i className="fas fa-plus-circle" style={{ marginRight: 8 }} />
        Enregistrer le Partenaire Financier
      </button>
    </div>
  )
}
