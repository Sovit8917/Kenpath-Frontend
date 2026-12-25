import { Link } from 'react-router';
import { ROUTES } from '@/constants/routes';

export default function NotFoundPage() {
  return (
    <main className="status-page">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link to={ROUTES.DASHBOARD}>Go to dashboard</Link>
    </main>
  );
}
