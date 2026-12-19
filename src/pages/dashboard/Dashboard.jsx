import { useEffect, useState } from 'react';
import StatsCard from '@/components/dashboard/StatsCard';
import RecentActivity from '@/components/dashboard/RecentActivity';
import DashboardChart from '@/components/dashboard/DashboardChart';
import Loader from '@/components/common/Loader';
import api from '@/services/api';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/dashboard/stats')
      .then(({ data }) => setStats(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1>Dashboard</h1>
      {error && <p className="field-error" style={{ marginBottom: '1rem' }}>{error}</p>}
      <div className="grid">
        <StatsCard title="Total Publications" value={stats?.publications} />
        <StatsCard title="Published" value={stats?.published} />
        <StatsCard title="Drafts" value={stats?.drafts} />
        <StatsCard title="Users" value={stats?.users} />
      </div>
      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <DashboardChart data={stats?.monthly ?? []} />
        <RecentActivity items={stats?.recentActivity ?? []} />
      </div>
    </div>
  );
}
