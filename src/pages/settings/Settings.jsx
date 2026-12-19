import { useState } from 'react';
import useAuth from '@/hooks/useAuth';
import FormField from '@/components/forms/FormField';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import api from '@/services/api';
import { APP_NAME } from '@/utils/constants';

export default function Settings() {
  const { user } = useAuth();
  const [form, setForm] = useState({ siteName: APP_NAME, siteDescription: '' });
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await api.put('/settings', form);
      setMessage('Settings saved.');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1>Settings</h1>
      <form className="card" onSubmit={handleSubmit} style={{ maxWidth: 560 }}>
        <FormField label="Site name" htmlFor="siteName">
          <Input id="siteName" value={form.siteName} onChange={(e) => setForm({ ...form, siteName: e.target.value })} />
        </FormField>
        <FormField label="Site description" htmlFor="siteDescription">
          <textarea id="siteDescription" rows={3} value={form.siteDescription} onChange={(e) => setForm({ ...form, siteDescription: e.target.value })} />
        </FormField>
        <p className="muted" style={{ marginBottom: '1rem' }}>Signed in as {user?.email}</p>
        {message && <p style={{ marginBottom: '1rem' }}>{message}</p>}
        <Button type="submit" loading={saving}>Save settings</Button>
      </form>
    </div>
  );
}
