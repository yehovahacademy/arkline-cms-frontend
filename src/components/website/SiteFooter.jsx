import { noNav } from './SitePreview';

export default function SiteFooter({ content }) {
  const { logo, brandName, tagline, columns } = content;
  return (
    <footer className="site-footer">
      <div className="site-footer-brand">
        <div className="site-brand">
          <img src={logo} alt="" className="site-logo-md" />
          <span>{brandName}</span>
        </div>
        <p>{tagline}</p>
      </div>
      {columns.map((col) => (
        <div className="site-footer-col" key={col.heading}>
          <h4>{col.heading}</h4>
          {col.links.map((l) => (
            <a key={l.label} href={l.href} onClick={noNav}>{l.label}</a>
          ))}
        </div>
      ))}
    </footer>
  );
}
