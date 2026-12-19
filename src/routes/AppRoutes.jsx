import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Login from '@/pages/auth/Login';
import Dashboard from '@/pages/dashboard/Dashboard';
import Publications from '@/pages/publications/Publications';
import CreatePublication from '@/pages/publications/CreatePublication';
import EditPublication from '@/pages/publications/EditPublication';
import ViewPublication from '@/pages/publications/ViewPublication';
import Categories from '@/pages/categories/Categories';
import MediaLibrary from '@/pages/media/MediaLibrary';
import Users from '@/pages/users/Users';
import Settings from '@/pages/settings/Settings';
import NotFound from '@/pages/NotFound';
import { USER_ROLES } from '@/utils/constants';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="publications" element={<Publications />} />
          <Route path="publications/new" element={<CreatePublication />} />
          <Route path="publications/:id" element={<ViewPublication />} />
          <Route path="publications/:id/edit" element={<EditPublication />} />
          <Route path="categories" element={<Categories />} />
          <Route path="media" element={<MediaLibrary />} />
          <Route element={<ProtectedRoute roles={[USER_ROLES.ADMIN]} />}>
            <Route path="users" element={<Users />} />
          </Route>
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
