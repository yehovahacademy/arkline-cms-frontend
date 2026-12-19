import Button from '@/components/common/Button';

export default function MediaGallery({ items = [], onDelete, onSelect }) {
  if (items.length === 0) return <p className="muted">No media uploaded yet.</p>;

  return (
    <div className="media-grid">
      {items.map((m) => (
        <div className="media-item" key={m.id} onClick={() => onSelect?.(m)}>
          <img src={m.url} alt={m.name} loading="lazy" />
          <p title={m.name}>{m.name}</p>
          {onDelete && (
            <div style={{ padding: '0 .4rem .4rem' }}>
              <Button variant="danger" size="sm" onClick={(e) => { e.stopPropagation(); onDelete(m); }}>Delete</Button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
