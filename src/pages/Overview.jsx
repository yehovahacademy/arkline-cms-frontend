import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Globe, Search } from 'lucide-react';
import Topbar from '@/components/layout/Topbar';
import { useWebsiteContent } from '@/context/WebsiteContentContext';
import { SITE_DOMAIN, WEBSITE_PAGES } from '@/config/websitePages';

const TZ = 'Asia/Kolkata';

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function greeting(now) {
  const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: TZ }).format(now));
  return hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
}

/** Where the panel opens: a greeting, page search, India time and the site's pages. */
export default function Overview() {
  const now = useNow();
  const navigate = useNavigate();
  const { pageChanged, changeCount } = useWebsiteContent();
  const [query, setQuery] = useState('');
  const searchRef = useRef(null);

  // "/" focuses the search, as in the Allvest panel.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? WEBSITE_PAGES.filter((p) => `arkline website ${p.label}`.toLowerCase().includes(q)) : [];
  }, [query]);

  const [time, ampm] = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: TZ }).format(now).split(' ');
  const date = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ }).format(now);

  return (
    <>
      <Topbar crumb="Arkline CMS Panel" title="Overview" publishing={false} />
      <section className="greet-card">
        <div className="greet-main">
          <p className="greet-eyebrow">ARKLINE CMS CONSOLE</p>
          <h2 className="greet-title">{greeting(now)}, there</h2>
          <div className="search">
            <Search size={18} strokeWidth={1.8} />
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && results[0]) navigate(results[0].href);
                if (e.key === 'Escape') setQuery('');
              }}
              placeholder="Search pages and modules"
              aria-label="Search pages and modules"
            />
            <kbd>/</kbd>
            {results.length > 0 && (
              <ul className="search-results">
                {results.map((p) => (
                  <li key={p.key}>
                    <Link to={p.href}><p.Icon size={16} strokeWidth={1.8} /> Arkline Website · {p.label}</Link>
                  </li>
                ))}
              </ul>
            )}
            {query.trim() && results.length === 0 && <div className="search-results empty">No page matches “{query}”.</div>}
          </div>
        </div>
        <div className="clock-card">
          <p className="clock-label">INDIA TIME</p>
          <p className="clock-time">{time}<span>{ampm?.toUpperCase()}</span></p>
          <p className="clock-date">{date}</p>
        </div>
      </section>

      <p className="section-label">WEBSITES</p>
      <div className="site-cards">
        <div className="site-card-cms">
          <div className="site-card-head">
            <span className="site-card-icon"><Globe size={20} strokeWidth={1.8} /></span>
            <div>
              <p className="site-card-name">Arkline Website</p>
              <p className="site-card-domain">{SITE_DOMAIN}</p>
            </div>
            {changeCount > 0 && <span className="cms-badge cms-badge-warn" style={{ marginLeft: 'auto' }}>{changeCount} unpublished</span>}
          </div>
          <div className="chips">
            {WEBSITE_PAGES.map((p) => (
              <Link key={p.key} to={p.href} className="chip">
                {p.label}
                {pageChanged(p.key) && <span className="change-dot" />}
                <ArrowUpRight size={14} strokeWidth={1.8} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
