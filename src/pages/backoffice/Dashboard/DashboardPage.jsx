import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const KPI_DATA = [
  { label: 'Nombre de dossiers', value: '1,284', trend: '+8%',  trendDir: 'up',   accent: 'var(--brand)',   icon: 'fa-folder',       fill: 68 },
  { label: 'Dossiers acceptés',  value: '856',   trend: '+12%', trendDir: 'up',   accent: 'var(--emerald)', icon: 'fa-check-circle', fill: 66 },
  { label: 'En attente',         value: '312',   trend: '-3%',  trendDir: 'down', accent: 'var(--amber)',   icon: 'fa-clock',        fill: 24 },
  { label: 'Refusés',            value: '116',   trend: '-5%',  trendDir: 'down', accent: 'var(--rose)',    icon: 'fa-times-circle', fill: 9  },
]

const ACTIVITES = [
  { partenaire: 'AssurSwap',   dossiers: 124, volume: '45,000,000 CFA', status: 'actif' },
  { partenaire: 'BGFI Bank',   dossiers: 89,  volume: '32,400,000 CFA', status: 'actif' },
  { partenaire: 'FINCA RDC',   dossiers: 61,  volume: '18,200,000 CFA', status: 'attente' },
  { partenaire: 'Samsung RDC', dossiers: 47,  volume: '12,600,000 CFA', status: 'actif' },
]

const PERIODS = ['7J', '30J', '3M', '1AN']

// Inline KpiCard component since it doesn't exist yet
function KpiCard({ label, value, trend, trendDir, accent, icon, fill }) {
  return (
    <div className="kpi-card">
      <div className="kpi-top">
        <div>
          <div className="kpi-label">{label}</div>
          <div className="kpi-value">{value}</div>
        </div>
        <i className={`fas ${icon} kpi-icon`} style={{ color: accent }} />
      </div>
      <div className="kpi-bar">
        <div className="kpi-fill" style={{ width: `${fill}%`, backgroundColor: accent }} />
      </div>
      <div className="kpi-trend" style={{ color: trendDir === 'up' ? 'var(--emerald)' : 'var(--rose)' }}>
        <i className={`fas fa-arrow-${trendDir === 'up' ? 'up' : 'down'}`} /> {trend}
      </div>
    </div>
  )
}

// Inline StatusBadge component since it doesn't exist yet
function StatusBadge({ status }) {
  const statusMap = {
    'actif': { label: 'Actif', class: 'badge actif' },
    'attente': { label: 'En attente', class: 'badge attente' },
    'refuse': { label: 'Refusé', class: 'badge refuse' },
  }
  const statusConfig = statusMap[status] || statusMap['attente']
  return <span className={statusConfig.class}>{statusConfig.label}</span>
}

export default function DashboardPage() {
  const [activePeriod, setActivePeriod] = useState('30J')
  const navigate = useNavigate()

  return (
    <div>
      <div className="db-header fu">
        <div>
          <div className="db-title">Vue d'ensemble</div>
          <div className="db-sub">Toutes les métriques de la plateforme</div>
        </div>
        <div className="period-wrap">
          {PERIODS.map(p => (
            <button
              key={p}
              className={`period-btn${activePeriod === p ? ' active' : ''}`}
              onClick={() => setActivePeriod(p)}
            >{p}</button>
          ))}
        </div>
      </div>

      <div className="kpi-grid">
        {KPI_DATA.map(k => <KpiCard key={k.label} {...k} />)}
      </div>

      <div className="rev-grid fu2">
        <div className="rev-card dark">
          <div>
            <div className="rev-label">Chiffre d'Affaire Total Crédit</div>
            <div className="rev-value">452,000,000 <span className="rev-unit">CFA</span></div>
            <div className="rev-delta">
              <i className="fas fa-arrow-up" /> +18% vs période préc.
            </div>
          </div>
          <i className="fas fa-sack-dollar rev-icon" />
        </div>
        <div className="rev-card light">
          <div style={{ width: '100%' }}>
            <div className="rev-label" style={{ color: 'var(--text-muted)' }}>Derniers Dossiers Acceptés</div>
            <div style={{ marginTop: 8 }}>
              {[['Jean Dupont', '1,200,000 CFA'], ['Marie Kone', '450,000 CFA']].map(([n, v]) => (
                <div key={n} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '.875rem' }}>
                  <span style={{ fontWeight: 500 }}>{n}</span>
                  <span style={{ color: 'var(--brand)', fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="tbl-card fu3">
        <div className="tbl-head">
          <div className="tbl-title">Activités Récentes & Classements</div>
          <span className="tbl-cta" onClick={() => navigate('/backoffice/partenaires/fin')} style={{ cursor: 'pointer' }}>
            Voir tout <i className="fas fa-arrow-right" style={{ fontSize: '.65rem' }} />
          </span>
        </div>
        <table className="dt">
          <thead>
            <tr>
              <th>Partenaire / Banque</th>
              <th>Dossiers</th>
              <th>Volume</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {ACTIVITES.map(a => (
              <tr key={a.partenaire}>
                <td><strong>{a.partenaire}</strong></td>
                <td>{a.dossiers}</td>
                <td>{a.volume}</td>
                <td><StatusBadge status={a.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
