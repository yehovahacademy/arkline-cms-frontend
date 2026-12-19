import { timeAgo } from '@/utils/formatDate';

export default function RecentActivity({ items = [] }) {
  return (
    <div className="card">
      <h3 style={{ marginBottom: '.75rem' }}>Recent Activity</h3>
      {items.length === 0 ? (
        <p className="muted">No recent activity.</p>
      ) : (
        <ul style={{ listStyle: 'none', display: 'grid', gap: '.6rem' }}>
          {items.map((item) => (
            <li key={item.id}>
              <strong>{item.user}</strong> {item.action}{' '}
              <span className="muted">· {timeAgo(item.createdAt)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
