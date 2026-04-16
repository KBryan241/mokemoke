import { useState } from 'react'

const TAEG = 0.13
const FEE_RATE = 0.05

export default function NouveauDossierPage() {
  const [montant, setMontant] = useState(500000)
  const [duree, setDuree] = useState(12)

  const frais = montant * FEE_RATE
  const interets = montant * TAEG * (duree / 12)
  const total = montant + interets + frais
  const mensualite = total / duree

  const amortRows = Array.from({ length: duree }, (_, i) => {
    const mois = i + 1
    const intMois = (montant - (montant / duree) * i) * (TAEG / 12)
    const principal = montant / duree
    const restant = montant - principal * mois
    return { mois, mensualite: (principal + intMois).toFixed(0), principal: principal.toFixed(0), interets: intMois.toFixed(0), restant: Math.max(0, restant).toFixed(0) }
  })

  return (
    <div className="fp">
      <div className="fp-hdr fu"><div className="fp-title">Nouveau Dossier de Crédit</div><div className="fp-sub">Remplissez toutes les sections pour soumettre le dossier</div></div>

      {/* Section 1 — Commerçant */}
      <div className="fs fu" style={{ background: 'linear-gradient(135deg,var(--brand-deep),var(--brand))', border: 'none' }}>
        <div className="s-head" style={{ borderBottomColor: 'rgba(255,255,255,.1)' }}>
          <div className="s-num" style={{ background: 'rgba(255,255,255,.15)' }}>1</div>
          <div><div className="s-ttl" style={{ color: '#fff' }}>Informations du Commerçant</div><div className="s-desc">Partenaire demandeur du financement</div></div>
          <i className="fas fa-store s-ico" style={{ color: 'rgba(255,255,255,.2)' }} />
        </div>
        <div className="fg">
          <div><label className="fl-lbl" style={{ color: 'rgba(255,255,255,.5)' }}>ID Dossier</label><input className="fi" defaultValue="DOS-2026-XXXX" readOnly style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.9)', cursor: 'not-allowed' }} /></div>
          <div><label className="fl-lbl" style={{ color: 'rgba(255,255,255,.5)' }}>Partenaire</label><select className="fi" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.9)' }}><option>AssurSwap</option><option>Samsung RDC</option></select></div>
          <div><label className="fl-lbl" style={{ color: 'rgba(255,255,255,.5)' }}>Nom Client</label><input className="fi" placeholder="Nom de famille" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.9)' }} /></div>
          <div><label className="fl-lbl" style={{ color: 'rgba(255,255,255,.5)' }}>Prénom</label><input className="fi" placeholder="Prénom" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.9)' }} /></div>
        </div>
      </div>

      {/* Section 2 — KYC */}
      <div className="fs fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--amber)' }}>2</div>
          <div><div className="s-ttl">KYC — Informations Personnelles</div></div>
          <i className="fas fa-id-card s-ico" />
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Téléphone</label><input className="fi" type="tel" placeholder="+243..." /></div>
          <div><label className="fl-lbl">Email</label><input className="fi" type="email" placeholder="client@email.com" /></div>
          <div><label className="fl-lbl">N° CIN / Passeport</label><input className="fi" placeholder="Numéro de pièce d'identité" /></div>
          <div><label className="fl-lbl">Profession</label><input className="fi" placeholder="Ex: Commerçant" /></div>
          <div className="s2"><label className="fl-lbl">Adresse</label><input className="fi" placeholder="Adresse complète du client" /></div>
        </div>
      </div>

      {/* Section 3 — Banque */}
      <div className="fs fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'var(--sky)' }}>3</div>
          <div><div className="s-ttl">Informations Bancaires</div></div>
          <i className="fas fa-university s-ico" />
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Banque Partenaire</label><select className="fi"><option>BGFI Bank</option><option>FINCA RDC</option><option>Rawbank</option></select></div>
          <div><label className="fl-lbl">Objet du Financement</label><input className="fi" placeholder="Ex: Smartphone Samsung A54" /></div>
          <div><label className="fl-lbl">Montant Facture TTC</label><input className="fi" type="number" placeholder="0" /></div>
          <div><label className="fl-lbl">Apport Client (%)</label><input className="fi" type="number" placeholder="0" /></div>
        </div>
      </div>

      {/* Section 4 — Simulateur */}
      <div className="fs sim-s fu2">
        <div className="s-head" style={{ borderBottomColor: 'rgba(67,67,143,.12)' }}>
          <div className="s-num" style={{ background: 'var(--brand)' }}>4</div>
          <div><div className="s-ttl">Simulateur de Crédit</div><div className="s-desc">Calculez les mensualités en temps réel</div></div>
          <i className="fas fa-calculator s-ico" />
        </div>
        <div className="fg">
          <div>
            <label className="fl-lbl">Montant à financer (CFA)</label>
            <input className="fi" type="number" value={montant} onChange={e => setMontant(Number(e.target.value))} />
          </div>
          <div>
            <label className="fl-lbl">Durée (mois)</label>
            <select className="fi" value={duree} onChange={e => setDuree(Number(e.target.value))}>
              {[3,6,9,12,18,24].map(m => <option key={m} value={m}>{m} mois</option>)}
            </select>
          </div>
        </div>
        <div className="sim-result" style={{ marginTop: 18 }}>
          <div><div className="sim-res-lbl">Crédit Net à Financer</div><div className="sim-res-val">{total.toLocaleString()} CFA</div></div>
          <div style={{ textAlign: 'right' }}><div className="sim-res-lbl">Mensualité estimée</div><div className="sim-res-val">{mensualite.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} CFA</div></div>
        </div>
        <div className="amort-wrap">
          <div className="amort-cap">Tableau d'amortissement estimatif</div>
          <div style={{ overflowX: 'auto' }}>
            <table className="amort">
              <thead><tr><th>Mois</th><th>Mensualité</th><th>Principal</th><th>Intérêts</th><th>Restant dû</th></tr></thead>
              <tbody>
                {amortRows.map(r => (
                  <tr key={r.mois}><td>{r.mois}</td><td>{Number(r.mensualite).toLocaleString()}</td><td>{Number(r.principal).toLocaleString()}</td><td>{Number(r.interets).toLocaleString()}</td><td>{Number(r.restant).toLocaleString()}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Section 5 — Pièces */}
      <div className="fs upload-s fu">
        <div className="s-head" style={{ marginBottom: 14, paddingBottom: 0, borderBottom: 'none' }}>
          <div className="s-num" style={{ background: 'var(--text-muted)' }}>5</div>
          <div><div className="s-ttl">Pièces Jointes</div><div className="s-desc">Documents PDF requis</div></div>
          <i className="fas fa-paperclip s-ico" />
        </div>
        {[["📄","Pièce d'identité"],["🧾","Facture proforma"],["✍️","Mandat signé par le client"],["🏦","RIB client"]].map(([emoji, label]) => (
          <div key={label} className="upload-row"><span>{emoji} {label}</span><input type="file" style={{ fontSize: '.75rem' }} /></div>
        ))}
      </div>

      {/* Section 6 — Admin */}
      <div className="fs dark-s fu2">
        <div className="s-head">
          <div className="s-num" style={{ background: 'rgba(255,255,255,.1)' }}>6</div>
          <div><div className="s-ttl">Réservé à l'administration MokéMoké</div><div className="s-desc">Validation finale avant transmission</div></div>
          <i className="fas fa-lock s-ico" />
        </div>
        <div className="fg">
          <div><label className="fl-lbl">Vérifié par</label><input className="fi" type="text" placeholder="Nom de l'agent" /></div>
          <div><label className="fl-lbl">Date</label><input className="fi" type="text" defaultValue="29 / 03 / 2026" /></div>
          <div className="s2">
            <label className="fl-lbl">Statut du dossier</label>
            <div style={{ display: 'flex', gap: 18, marginTop: 6 }}>
              {[['Complet','var(--emerald)'],['Incomplet','var(--amber)'],['Refusé','var(--rose)']].map(([label, color]) => (
                <label key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '.875rem', color: 'rgba(255,255,255,.7)', cursor: 'pointer' }}>
                  <input type="radio" name="statut" style={{ accentColor: color }} />{label}
                </label>
              ))}
            </div>
          </div>
          <div className="s2"><label className="fl-lbl">Motif</label><textarea className="fi" rows={3} placeholder="Préciser si incomplet ou refusé..." /></div>
        </div>
      </div>

      <button className="sub-btn fu3">
        <i className="fas fa-paper-plane" style={{ marginRight: 9 }} />Transmettre le dossier à la banque
      </button>
    </div>
  )
}
