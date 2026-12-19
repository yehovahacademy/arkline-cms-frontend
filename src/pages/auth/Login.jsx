import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '@/hooks/useAuth';
import FormField from '@/components/forms/FormField';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import { APP_NAME } from '@/utils/constants';
import { validateLogin } from '@/utils/validators';

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateLogin(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    setError('');
    try {
      await login(form);
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={handleSubmit} noValidate>
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <img src="/logo.svg" alt="" width={48} />
          <h1 style={{ marginTop: '.5rem' }}>{APP_NAME}</h1>
          <p className="muted">Sign in to continue</p>
        </div>
        <FormField label="Email" htmlFor="email" error={errors.email}>
          <Input id="email" type="email" autoComplete="email" value={form.email} onChange={set('email')} />
        </FormField>
        <FormField label="Password" htmlFor="password" error={errors.password}>
          <Input id="password" type="password" autoComplete="current-password" value={form.password} onChange={set('password')} />
        </FormField>
        {error && <p className="field-error" style={{ marginBottom: '1rem' }}>{error}</p>}
        <Button type="submit" loading={loading} style={{ width: '100%', justifyContent: 'center' }}>
          Sign in
        </Button>
      </form>
    </div>
  );
}
