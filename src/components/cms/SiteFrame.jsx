import '@/assets/styles/website.css';

/**
 * Shows a piece of the website with the site's own styles, slightly enlarged
 * so it reads at the panel's size. `layout` adds the page's column
 * (about / contact) around it.
 */
export default function SiteFrame({ layout, children }) {
  const inner = layout === 'about' ? 'site-about' : layout === 'contact' ? 'site-contact' : null;
  return <div className="site site-frame">{inner ? <div className={inner}>{children}</div> : children}</div>;
}
