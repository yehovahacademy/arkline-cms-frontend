export default function StatsCard({ title, value, hint }) {
  return (
    <div className="card">
      <p className="muted">{title}</p>
      <p className="stat-value">{value ?? '—'}</p>
      {hint && <small className="muted">{hint}</small>}
    </div>
  );
}
