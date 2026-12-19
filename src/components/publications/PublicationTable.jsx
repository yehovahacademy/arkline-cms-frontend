import { Link } from 'react-router-dom';
import Button from '@/components/common/Button';
import { formatDate } from '@/utils/formatDate';

export default function PublicationTable({ publications = [], onDelete }) {
  if (publications.length === 0) return <p className="muted">No publications found.</p>;

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Category</th>
          <th>Status</th>
          <th>Updated</th>
          <th style={{ width: 200 }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {publications.map((p) => (
          <tr key={p.id}>
            <td><Link to={`/publications/${p.id}`}>{p.title}</Link></td>
            <td>{p.category?.name ?? p.category ?? '—'}</td>
            <td><span className={`badge badge-${p.status}`}>{p.status}</span></td>
            <td>{formatDate(p.updatedAt)}</td>
            <td style={{ display: 'flex', gap: '.4rem' }}>
              <Link className="btn btn-secondary btn-sm" to={`/publications/${p.id}`}>View</Link>
              <Link className="btn btn-secondary btn-sm" to={`/publications/${p.id}/edit`}>Edit</Link>
              <Button variant="danger" size="sm" onClick={() => onDelete?.(p)}>Delete</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
