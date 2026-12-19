import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="auth-page" style={{ flexDirection: 'column', gap: '1rem' }}>
      <h1 style={{ fontSize: '3rem', margin: 0 }}>404</h1>
      <p className="muted">The page you're looking for doesn't exist.</p>
      <Link className="btn btn-primary" to="/">Go to Dashboard</Link>
    </div>
  );
}
