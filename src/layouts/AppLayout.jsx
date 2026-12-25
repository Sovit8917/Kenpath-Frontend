import { NavLink, Outlet } from 'react-router';
import Brand from '@/components/layout/Brand';
import { ROUTES } from '@/constants/routes';

export default function AppLayout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="app-header">
        <div className="container app-header__inner">
          <Brand />
          <nav aria-label="Main">
            <NavLink to={ROUTES.READINGS} end>
              Readings
            </NavLink>
            <NavLink to={ROUTES.REPORTS}>Reports</NavLink>
          </nav>
        </div>
      </header>
      <main id="main" className="container">
        <Outlet />
      </main>
    </>
  );
}
