import { Link, useLocation } from 'react-router';
import PageHeader from '@/components/ui/PageHeader';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/features/auth/AuthContext';
import AuthForm from '@/features/auth/AuthForm';
import { validateRegister } from '@/features/auth/validation';

const FIELDS = [
  { name: 'name', label: 'Name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    autoComplete: 'new-password',
    hint: 'At least 8 characters.',
  },
];

export default function RegisterPage() {
  const { register } = useAuth();
  const { state } = useLocation();
  return (
    <>
      <PageHeader title="Create account" />
      <AuthForm
        fields={FIELDS}
        validate={validateRegister}
        onSubmit={register}
        submitLabel="Create account"
        pendingLabel="Creating account…"
      />
      <p>
        Already registered?{' '}
        <Link to={ROUTES.LOGIN} state={state}>
          Log in
        </Link>
      </p>
    </>
  );
}
