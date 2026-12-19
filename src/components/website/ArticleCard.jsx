import { noNav } from './SitePreview';

/** One card of the "Our Articles" carousel, as the live site draws it. */
export default function ArticleCard({ article }) {
  const { image, alt, category, title, excerpt, accent, href } = article;
  return (
    <article className="site-card" style={{ '--accent': accent || '#1a4d8f' }}>
      <div className="site-card-accent" />
      <div className="site-card-image">
        {image ? <img src={image} alt={alt || title} loading="lazy" /> : <div className="site-card-noimg">No image</div>}
        {category && <span className="site-card-category">{category}</span>}
      </div>
      <div className="site-card-body">
        <h3>{title || 'Article title'}</h3>
        <p>{excerpt || 'Short summary of the article.'}</p>
        <a href={href || '#'} onClick={noNav} target="_blank" rel="noopener noreferrer">READ MORE ↗</a>
      </div>
    </article>
  );
}
