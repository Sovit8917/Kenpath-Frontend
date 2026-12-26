import { useEffect, useId, useRef, useState } from 'react';
import { NavLink, Outlet } from 'react-router';
import Brand from '@/components/layout/Brand';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/features/auth/AuthContext';

export default function AppLayout() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const handleLogout = () => {
    closeMenu();
    logout();
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header ref={headerRef} className="app-header">
        <div className="container app-header__inner">
          <Brand />
          <button
            ref={toggleRef}
            type="button"
            className="app-header__toggle"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
              {menuOpen ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
          <div id={menuId} className={`app-header__menu${menuOpen ? ' is-open' : ''}`}>
            <nav aria-label="Main">
              <NavLink to={ROUTES.DASHBOARD} end onClick={closeMenu}>
                Dashboard
              </NavLink>
              <NavLink to={ROUTES.READINGS} onClick={closeMenu}>
                Readings
              </NavLink>
              <NavLink to={ROUTES.REPORTS} onClick={closeMenu}>
                Reports
              </NavLink>
            </nav>
            <div className="app-header__account">
              <span>{user.name}</span>
              <button type="button" className="button button--quiet" onClick={handleLogout}>
                Log out
              </button>
            </div>
          </div>
        </div>
      </header>
      <main id="main" className="container">
        <Outlet key={user.id} />
      </main>
    </>
  );
}
