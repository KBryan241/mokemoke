export default function EditMandatPage() {
  return (
    <div className="fp" style={{ maxWidth: 700 }}>
      <div className="fp-hdr fu"><div className="fp-title">Editer le Mandat</div><div className="fp-sub">Document de recherche de financement</div></div>
      <div className="fs fu2" style={{ fontSize: '.875rem', lineHeight: 1.8 }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.05rem', fontWeight: 600, marginBottom: 18, textTransform: 'uppercase' }}>Mandat de Recherche de Financement</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 14 }}>ENTRE LES SOUSSIGNÉS :</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
          <p><strong>Le Mandant :</strong> <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '55%', padding: '2px 6px', fontFamily: "'Fredoka',sans-serif" }} placeholder="Nom complet..." /></p>
          <p><strong>Adresse :</strong> <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '70%', padding: '2px 6px', fontFamily: "'Fredoka',sans-serif" }} /></p>
          <p><strong>Banque :</strong> <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '25%', padding: '2px 6px', fontFamily: "'Fredoka',sans-serif" }} /> &nbsp;<strong>Compte :</strong> <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '25%', padding: '2px 6px', fontFamily: "'Fredoka',sans-serif" }} /></p>
        </div>
        <div style={{ background: 'var(--brand-glass)', border: '1px solid rgba(67,67,143,.12)', borderRadius: 'var(--r-lg)', padding: 18, margin: '14px 0' }}>
          <h4 style={{ color: 'var(--brand)', fontWeight: 600, marginBottom: 10, fontSize: '.875rem', textTransform: 'uppercase' }}>Objet du Mandat</h4>
          <p>Désignation : <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '60%', fontFamily: "'Fredoka',sans-serif" }} /></p>
          <p style={{ marginTop: 8 }}>Montant TTC : <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '20%', fontFamily: "'Fredoka',sans-serif" }} /> &nbsp;Financement : <input style={{ border: 'none', borderBottom: '1.5px solid var(--border-mid)', outline: 'none', width: '20%', fontFamily: "'Fredoka',sans-serif" }} /></p>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '.8rem' }}>Le Mandant reconnaît que le déblocage des fonds s'effectuera par virement direct sur le compte du commerçant.</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 36 }}>
          <div style={{ width: 170, height: 75, border: '1.5px dashed var(--border-mid)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: '.7rem', color: 'var(--text-faint)' }}>Signature Mandant<br/>(Bon pour mandat)</div>
          <div style={{ width: 170, height: 75, border: '1.5px dashed var(--border-mid)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', color: 'var(--brand)', fontWeight: 600 }}>mokémoké</div>
        </div>
      </div>
      <button className="pdf-btn fu3"><i className="fas fa-file-pdf" /> Télécharger en PDF</button>
    </div>
  )
}
