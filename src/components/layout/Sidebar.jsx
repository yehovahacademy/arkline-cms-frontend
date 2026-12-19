import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, LayoutDashboard, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useWebsiteContent } from '@/context/WebsiteContentContext';
import { useSidebarCollapsed } from '@/hooks/useSidebarCollapsed';
import { WEBSITE_PAGES } from '@/config/websitePages';
import { ROUTES } from '@/utils/constants';
import ArklineLogo from './ArklineLogo';

const ChangeDot = () => <span className="change-dot" title="Unpublished changes" aria-label="Unpublished changes" />;

/**
 * Sticky card with the site map (Overview, Arkline Website > its pages);
 * the toggle compresses it to a rail of icons (remembered in this browser).
 */
export default function Sidebar() {
  const { pathname } = useLocation();
  const { collapsed, toggleSidebar } = useSidebarCollapsed();
  const { pageChanged, draft } = useWebsiteContent();
  const [websiteOpen, setWebsiteOpen] = useState(true);
  const websiteActive = pathname.startsWith(ROUTES.WEBSITE);
  const anyChanged = WEBSITE_PAGES.some((p) => pageChanged(p.key));
  const ToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <aside className="sidebar">
      <div className="sidebar-head">
        <div className="sidebar-brand">
          <ArklineLogo compact={collapsed} />
          {!collapsed && <p>CMS Panel</p>}
        </div>
        <button
          type="button"
          className="sidebar-toggle"
          onClick={toggleSidebar}
          aria-label={collapsed ? 'Expand sidebar' : 'Compress sidebar'}
          aria-expanded={!collapsed}
          title={collapsed ? 'Expand sidebar' : 'Compress sidebar'}
        >
          <ToggleIcon size={18} strokeWidth={1.8} />
        </button>
      </div>

      {collapsed ? (
        <nav className="rail" aria-label="Admin navigation">
          <NavLink to={ROUTES.DASHBOARD} end className="rail-item" title="Overview" aria-label="Overview">
            <LayoutDashboard size={22} strokeWidth={1.8} />
          </NavLink>
          <NavLink to={ROUTES.WEBSITE_HOME} className={() => `rail-item ${websiteActive ? 'active' : ''}`} title="Arkline Website" aria-label="Arkline Website">
            <Globe size={22} strokeWidth={1.8} />
            {anyChanged && <ChangeDot />}
          </NavLink>
        </nav>
      ) : (
        <nav className="tree" aria-label="Admin navigation">
          <NavLink to={ROUTES.DASHBOARD} end className="tree-top">
            <LayoutDashboard size={22} strokeWidth={1.8} />
            <span>Overview</span>
          </NavLink>
          <button type="button" className={`tree-top ${websiteActive ? 'open' : ''}`} aria-expanded={websiteOpen} onClick={() => setWebsiteOpen((o) => !o)}>
            <Globe size={22} strokeWidth={1.8} />
            <span>Arkline Website</span>
            {!websiteOpen && anyChanged && <ChangeDot />}
            <ChevronDown size={16} strokeWidth={1.8} className={`tree-chevron ${websiteOpen ? 'rotated' : ''}`} />
          </button>
          {websiteOpen && (
            <div className="tree-branch">
              {WEBSITE_PAGES.map((p) => (
                <NavLink key={p.key} to={p.href} className="tree-item">
                  <span className="tree-item-label">{p.label}</span>
                  {pageChanged(p.key) && <ChangeDot />}
                  {p.key === 'articles' && <span className="tree-meta">{draft.articles.length}</span>}
                </NavLink>
              ))}
            </div>
          )}
        </nav>
      )}
    </aside>
  );
}
