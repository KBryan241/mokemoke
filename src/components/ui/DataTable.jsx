// headers: string[], rows: ReactNode[][], onAdd: fn, addLabel: string
export default function DataTable({ title, headers, rows, onAdd, addLabel = 'Ajouter' }) {
  return (
    <div className="tbl-card fu2">
      <div className="tbl-head">
        <div className="tbl-title">{title}</div>
        {onAdd && (
          <span
            onClick={onAdd}
            style={{
              fontSize: '.8rem', background: 'var(--brand)', color: '#fff',
              padding: '6px 14px', borderRadius: 'var(--r-pill)', cursor: 'pointer', fontWeight: 500
            }}
          >
            <i className="fas fa-plus" style={{ marginRight: 5 }} />{addLabel}
          </span>
        )}
      </div>
      <table className="dt">
        <thead>
          <tr>{headers.map(h => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
