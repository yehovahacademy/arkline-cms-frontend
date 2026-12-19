import { NavLink } from 'react-router-dom';
import { APP_NAME, ROUTES } from '@/utils/constants';

const links = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', end: true },
  { to: ROUTES.PUBLICATIONS, label: 'Publications' },
  { to: ROUTES.CATEGORIES, label: 'Categories' },
  { to: ROUTES.MEDIA, label: 'Media Library' },
  { to: ROUTES.USERS, label: 'Users' },
  { to: ROUTES.SETTINGS, label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img src="/logo.svg" alt="" />
        <span>{APP_NAME}</span>
      </div>
      <nav>
        {links.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end}>
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
