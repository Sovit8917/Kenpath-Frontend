import { Link } from 'react-router';
import PageHeader from '@/components/ui/PageHeader';
import { ROUTES } from '@/constants/routes';

export default function LoginPage() {
  return (
    <>
      <PageHeader title="Log in" />
      <p>
        New to Sweety? <Link to={ROUTES.REGISTER}>Create an account</Link>
      </p>
    </>
  );
}
