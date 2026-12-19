import { useEffect, useState } from 'react';
import ArticleCard from './ArticleCard';

const VISIBLE = 3;

export default function ArticlesCarousel({ content, articles }) {
  const { badge, title, description } = content;
  const positions = Math.max(1, articles.length - VISIBLE + 1);
  const [index, setIndex] = useState(0);
  const go = (i) => setIndex(Math.min(Math.max(i, 0), positions - 1));

  // Stay in range when articles are removed.
  useEffect(() => {
    if (index > positions - 1) setIndex(positions - 1);
  }, [index, positions]);

  return (
    <section className="site-articles">
      <span className="site-badge">{badge}</span>
      <h2>{title}</h2>
      <p className="site-articles-desc">{description}</p>

      {articles.length === 0 ? (
        <p className="site-empty">No published articles yet.</p>
      ) : (
        <>
          <div className="site-carousel">
            <button type="button" className="site-arrow" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous">‹</button>
            <div className="site-carousel-viewport">
              <div className="site-carousel-track" style={{ transform: `translateX(calc(-${index} * (var(--card-w) + var(--card-gap))))` }}>
                {articles.map((a) => <ArticleCard key={a.id} article={a} />)}
              </div>
            </div>
            <button type="button" className="site-arrow" onClick={() => go(index + 1)} disabled={index >= positions - 1} aria-label="Next">›</button>
          </div>
          <div className="site-dots">
            {Array.from({ length: positions }, (_, i) => (
              <button key={i} type="button" className={i === index ? 'active' : ''} onClick={() => go(i)} aria-label={`Go to slide ${i + 1}`} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
