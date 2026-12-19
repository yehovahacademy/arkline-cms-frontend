/** Lightweight dependency-free bar chart. data: [{ label, value }] */
export default function DashboardChart({ title = 'Publications per month', data = [] }) {
  const max = Math.max(1, ...data.map((d) => d.value));

  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="chart">
        {data.map((d) => (
          <div className="chart-bar" key={d.label} title={`${d.label}: ${d.value}`}>
            <small>{d.value}</small>
            <span className="bar" style={{ height: `${(d.value / max) * 100}%` }} />
            <small>{d.label}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
