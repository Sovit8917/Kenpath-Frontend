import { NavLink, Outlet } from 'react-router';
import Brand from '@/components/layout/Brand';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/features/auth/AuthContext';

export default function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="app-header">
        <div className="container app-header__inner">
          <Brand />
          <nav aria-label="Main">
            <NavLink to={ROUTES.DASHBOARD} end>
              Dashboard
            </NavLink>
            <NavLink to={ROUTES.READINGS}>Readings</NavLink>
            <NavLink to={ROUTES.REPORTS}>Reports</NavLink>
          </nav>
          <div className="app-header__account">
            <span>{user.name}</span>
            <button type="button" className="button button--quiet" onClick={logout}>
              Log out
            </button>
          </div>
        </div>
      </header>
      <main id="main" className="container">
        <Outlet key={user.id} />
      </main>
    </>
  );
}
