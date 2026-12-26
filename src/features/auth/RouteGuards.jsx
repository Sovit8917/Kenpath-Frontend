import { Navigate, Outlet, useLocation } from 'react-router';
import { AppShellSkeleton, AuthSkeleton } from '@/components/ui/Skeleton';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/features/auth/AuthContext';

function SessionGate({ fallback, children }) {
  const { status, error, retry, logout } = useAuth();
  if (status === 'loading') {
    return fallback;
  }
  if (status === 'error') {
    return (
      <div className="status-page" role="alert">
        <p>{error}</p>
        <button type="button" className="button" onClick={retry}>
          Try again
        </button>{' '}
        <button type="button" className="button button--quiet" onClick={logout}>
          Log out
        </button>
      </div>
    );
  }
  return children;
}

export function ProtectedRoute() {
  const { status, reason } = useAuth();
  const location = useLocation();
  // After a deliberate logout, the next person must not inherit this page's address.
  const from = reason === 'logout' ? undefined : location.pathname + location.search;
  return (
    <SessionGate fallback={<AppShellSkeleton pathname={location.pathname} />}>
      {status === 'authenticated' ? (
        <Outlet />
      ) : (
        <Navigate to={ROUTES.LOGIN} replace state={{ from }} />
      )}
    </SessionGate>
  );
}

export function PublicOnlyRoute() {
  const { status } = useAuth();
  const { state } = useLocation();
  return (
    <SessionGate fallback={<AuthSkeleton />}>
      {status === 'authenticated' ? (
        <Navigate to={state?.from ?? ROUTES.DASHBOARD} replace />
      ) : (
        <Outlet />
      )}
    </SessionGate>
  );
}
