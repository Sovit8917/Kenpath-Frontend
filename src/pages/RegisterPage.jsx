import { Link } from 'react-router';
import PageHeader from '@/components/ui/PageHeader';
import { ROUTES } from '@/constants/routes';

export default function RegisterPage() {
  return (
    <>
      <PageHeader title="Create account" />
      <p>
        Already registered? <Link to={ROUTES.LOGIN}>Log in</Link>
      </p>
    </>
  );
}
