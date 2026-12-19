import { useState } from 'react';
import { Link } from 'react-router-dom';
import usePublications from '@/hooks/usePublications';
import useDebounce from '@/hooks/useDebounce';
import PublicationTable from '@/components/publications/PublicationTable';
import Pagination from '@/components/common/Pagination';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import Loader from '@/components/common/Loader';
import Input from '@/components/common/Input';
import { PUBLICATION_STATUS, ROUTES } from '@/utils/constants';

export default function Publications() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const debouncedSearch = useDebounce(search);

  const { publications, totalPages, loading, error, deletePublication } = usePublications({
    page,
    search: debouncedSearch,
    status,
  });

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deletePublication(toDelete.id);
      setToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 style={{ margin: 0 }}>Publications</h1>
        <Link className="btn btn-primary" to={ROUTES.CREATE_PUBLICATION}>+ New Publication</Link>
      </div>

      <div style={{ display: 'flex', gap: '.5rem', marginBottom: '1rem' }}>
        <Input placeholder="Search publications…" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select className="input" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {Object.values(PUBLICATION_STATUS).map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {error && <p className="field-error">{error}</p>}
      {loading ? <Loader /> : <PublicationTable publications={publications} onDelete={setToDelete} />}
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

      <ConfirmDialog
        isOpen={Boolean(toDelete)}
        title="Delete publication"
        message={`Delete "${toDelete?.title}"? This cannot be undone.`}
        confirmText="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
