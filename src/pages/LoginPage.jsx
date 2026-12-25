import { Link, useLocation } from 'react-router';
import PageHeader from '@/components/ui/PageHeader';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/features/auth/AuthContext';
import AuthForm from '@/features/auth/AuthForm';
import { validateLogin } from '@/features/auth/validation';

const FIELDS = [
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
];

export default function LoginPage() {
  const { login, reason } = useAuth();
  const { state } = useLocation();
  return (
    <>
      <PageHeader title="Log in" />
      {reason === 'expired' && (
        <p className="notice" role="status">
          Your session has ended. Please log in again.
        </p>
      )}
      <AuthForm
        fields={FIELDS}
        validate={validateLogin}
        onSubmit={login}
        submitLabel="Log in"
        pendingLabel="Logging in…"
      />
      <p>
        New to Sweety?{' '}
        <Link to={ROUTES.REGISTER} state={state}>
          Create an account
        </Link>
      </p>
    </>
  );
}
