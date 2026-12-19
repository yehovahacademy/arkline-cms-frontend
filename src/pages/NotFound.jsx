import { Link } from 'react-router-dom';
import Topbar from '@/components/layout/Topbar';

export default function NotFound() {
  return (
    <>
      <Topbar crumb="Arkline CMS Panel" title="Page not found" publishing={false} />
      <div className="page-card" style={{ justifyItems: 'start' }}>
        <p className="page-hint">There's no page at this address.</p>
        <Link className="btn btn-primary" to="/">Go to Overview</Link>
      </div>
    </>
  );
}
