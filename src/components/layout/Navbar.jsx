import { useNavigate } from 'react-router-dom';
import useAuth from '@/hooks/useAuth';
import Button from '@/components/common/Button';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar">
      <strong>Content Management</strong>
      <div className="navbar-user">
        <span className="muted">{user?.name || user?.email || 'User'}</span>
        <Button variant="secondary" size="sm" onClick={handleLogout}>Logout</Button>
      </div>
    </header>
  );
}
