import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Overview from '@/pages/Overview';
import NotFound from '@/pages/NotFound';
import HomeEditor from '@/pages/website/HomeEditor';
import AboutEditor from '@/pages/website/AboutEditor';
import ContactEditor from '@/pages/website/ContactEditor';
import ArticlesEditor from '@/pages/website/ArticlesEditor';
import HeaderEditor from '@/pages/website/HeaderEditor';
import FooterEditor from '@/pages/website/FooterEditor';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Login is disabled for now. To re-enable, add back the /login route (pages/auth/Login)
          and wrap the layout route in <ProtectedRoute />. */}
      <Route path="/login" element={<Navigate to="/" replace />} />

      <Route element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="website">
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<HomeEditor />} />
          <Route path="about" element={<AboutEditor />} />
          <Route path="contact" element={<ContactEditor />} />
          <Route path="articles" element={<ArticlesEditor />} />
          <Route path="header" element={<HeaderEditor />} />
          <Route path="footer" element={<FooterEditor />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
