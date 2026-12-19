import Button from './Button';

export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="pagination">
      <Button variant="secondary" size="sm" disabled={page === 1} onClick={() => onPageChange(page - 1)}>
        Prev
      </Button>
      {pages.map((p) => (
        <Button key={p} size="sm" variant={p === page ? 'primary' : 'secondary'} onClick={() => onPageChange(p)}>
          {p}
        </Button>
      ))}
      <Button variant="secondary" size="sm" disabled={page === totalPages} onClick={() => onPageChange(page + 1)}>
        Next
      </Button>
    </div>
  );
}
