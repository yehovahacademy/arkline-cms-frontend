import { useEffect, useState } from 'react';

const KEY = 'arkline_sidebar_collapsed';

/** Whether the sidebar is compressed to a rail of icons (remembered in this browser). */
export function useSidebarCollapsed() {
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(KEY) === 'true');
  useEffect(() => {
    document.documentElement.classList.toggle('sidebar-collapsed', collapsed);
    localStorage.setItem(KEY, String(collapsed));
  }, [collapsed]);
  return { collapsed, toggleSidebar: () => setCollapsed((c) => !c) };
}
