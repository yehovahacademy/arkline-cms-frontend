import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Loader from '@/components/common/Loader';
import publicationService from '@/services/publicationService';
import { formatDateTime } from '@/utils/formatDate';

export default function ViewPublication() {
  const { id } = useParams();
  const [publication, setPublication] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    publicationService.getById(id).then(setPublication).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="field-error">{error}</p>;
  if (!publication) return <Loader />;

  return (
    <div>
      <div className="page-header">
        <h1 style={{ margin: 0 }}>{publication.title}</h1>
        <div style={{ display: 'flex', gap: '.5rem' }}>
          <Link className="btn btn-secondary" to="/publications">Back</Link>
          <Link className="btn btn-primary" to={`/publications/${id}/edit`}>Edit</Link>
        </div>
      </div>
      <div className="card">
        <p className="muted" style={{ marginBottom: '1rem' }}>
          <span className={`badge badge-${publication.status}`}>{publication.status}</span>{' '}
          · {publication.category?.name ?? publication.category} · Updated {formatDateTime(publication.updatedAt)}
        </p>
        {/* Content is HTML from the CMS editor; sanitize server-side (or with DOMPurify) before rendering. */}
        <div dangerouslySetInnerHTML={{ __html: publication.content }} />
      </div>
    </div>
  );
}
