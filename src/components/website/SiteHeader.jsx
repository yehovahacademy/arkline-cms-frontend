import { noNav } from './SitePreview';

export default function SiteHeader({ content, active }) {
  const { logo, brandName, links, cta } = content;
  return (
    <header className="site-header">
      <a href="/" className="site-brand" onClick={noNav}>
        <img src={logo} alt="" className="site-logo-sm" />
        <span>{brandName}</span>
      </a>
      <nav className="site-nav">
        {links.map((l) => (
          <a key={l.label} href={l.href} onClick={noNav} className={active === l.href ? 'active' : ''}>{l.label}</a>
        ))}
        <a href={cta.href} className="site-cta" onClick={noNav}>{cta.label}</a>
      </nav>
    </header>
  );
}
