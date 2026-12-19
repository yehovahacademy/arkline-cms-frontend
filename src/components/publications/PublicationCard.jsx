import { Link } from 'react-router-dom';
import { formatDate } from '@/utils/formatDate';

export default function PublicationCard({ publication }) {
  const { id, title, excerpt, status, category, updatedAt } = publication;
  return (
    <div className="card">
      <span className={`badge badge-${status}`}>{status}</span>
      <h3 style={{ margin: '.5rem 0' }}>
        <Link to={`/publications/${id}`}>{title}</Link>
      </h3>
      {excerpt && <p className="muted">{excerpt}</p>}
      <small className="muted">
        {category?.name ?? category} · {formatDate(updatedAt)}
      </small>
    </div>
  );
}
