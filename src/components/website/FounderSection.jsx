export function FounderSection({ content }) {
  const { eyebrow, title, titleEmphasis, photo, name, lead, paragraphs } = content;
  return (
    <div className="site-about-founder">
      <div className="site-dot-divider"><span /></div>

      <p className="site-eyebrow-line">{eyebrow}</p>
      <h2 className="site-about-title">{title} <em>{titleEmphasis}</em></h2>
      <div className="site-about-rule" />

      <div className="site-about-grid">
        <div className="site-about-person">
          {photo && <img src={photo} alt={name} />}
          <p>{name}</p>
        </div>
        <div className="site-about-text">
          {lead && <p className="site-about-lead">{lead}</p>}
          {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
    </div>
  );
}

export function AboutStats({ stats }) {
  if (!stats.length) return null;
  return (
    <div className="site-about-stats" style={{ gridTemplateColumns: `repeat(${stats.length}, 1fr)` }}>
      {stats.map((s, i) => (
        <div key={i}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}
