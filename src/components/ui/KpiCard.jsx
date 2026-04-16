// Props: label, value, trend ('+12%'), trendDir ('up'|'down'|'flat'), accent (CSS color), icon (fa class), fill (0-100)
export default function KpiCard({ label, value, trend, trendDir = 'up', accent, icon, fill = 60 }) {
  const arrowIcon = trendDir === 'up' ? 'fa-arrow-up' : trendDir === 'down' ? 'fa-arrow-down' : 'fa-arrow-right'
  return (
    <div className="kpi-card fu">
      <div className="kpi-accent" style={{ background: accent }} />
      <div className="kpi-top">
        <div className="kpi-icon" style={{ background: accent + '1a' }}>
          <i className={`fas ${icon}`} style={{ color: accent }} />
        </div>
        {trend && (
          <span className={`kpi-trend ${trendDir}`}>
            <i className={`fas ${arrowIcon}`} />
            &nbsp;{trend}
          </span>
        )}
      </div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-bar">
        <div className="kpi-fill" style={{ width: `${fill}%`, background: accent }} />
      </div>
    </div>
  )
}
