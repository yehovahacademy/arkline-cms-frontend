import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

/** Sidebar | page content. Pages render their own <Topbar>. */
export default function DashboardLayout() {
  return (
    <div className="shell">
      <Sidebar />
      <main className="shell-main">
        <Outlet />
      </main>
    </div>
  );
}
