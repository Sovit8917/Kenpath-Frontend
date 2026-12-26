import Brand from '@/components/layout/Brand';
import { ROUTES } from '@/constants/routes';

export function Skeleton({ width, height = '1rem', className = '' }) {
  return (
    <span
      className={className ? `skeleton ${className}` : 'skeleton'}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

export function SkeletonRegion({ label, children }) {
  return (
    <div role="status" aria-busy="true">
      <span className="visually-hidden">{label}</span>
      {children}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <SkeletonRegion label="Loading your readings…">
      <section className="panel" aria-hidden="true">
        <div className="panel__head">
          <Skeleton width="10rem" height="1.25rem" />
          <Skeleton width="6rem" height="1rem" />
        </div>
        <ol className="day-track">
          {[0, 1, 2, 3].map((item) => (
            <li key={item} className="day-track__slot">
              <Skeleton width="5rem" height="1rem" />
              <Skeleton width="6.5rem" height="1.75rem" />
            </li>
          ))}
        </ol>
      </section>

      <section className="panel" aria-hidden="true">
        <div className="panel__head">
          <Skeleton width="8.5rem" height="1.25rem" />
          <Skeleton width="11rem" height="1rem" />
        </div>
        <dl className="stats">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="skeleton-stat">
              <dt>
                <Skeleton width="4.5rem" height="0.875rem" />
              </dt>
              <dd>
                <Skeleton width="5.5rem" height="1.75rem" />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="panel" aria-hidden="true">
        <div className="panel__head">
          <Skeleton width="9rem" height="1.25rem" />
          <Skeleton width="6.5rem" height="1rem" />
        </div>
        <div className="skeleton-rows">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="skeleton-row">
              <Skeleton width="35%" height="1rem" />
              <Skeleton width="30%" height="1rem" />
              <Skeleton width="3.5rem" height="1rem" />
            </div>
          ))}
        </div>
      </section>
    </SkeletonRegion>
  );
}

export function ReadingsSkeleton() {
  return (
    <SkeletonRegion label="Loading readings…">
      <section className="panel" aria-hidden="true">
        <div className="panel__head">
          <Skeleton width="9rem" height="1.25rem" />
          <Skeleton width="6rem" height="1rem" />
        </div>
        <ol className="day-log">
          {[0, 1, 2, 3].map((item) => (
            <li key={item}>
              <span className="day-log__slot">
                <Skeleton width="6.5rem" height="1rem" />
              </span>
              <span className="day-log__value">
                <Skeleton width="5.5rem" height="1.5rem" />
              </span>
              <span className="day-log__actions">
                <Skeleton width="4.5rem" height="2.25rem" />
              </span>
            </li>
          ))}
        </ol>
      </section>
    </SkeletonRegion>
  );
}

export function ReportsSkeleton() {
  return (
    <SkeletonRegion label="Loading report…">
      <section className="panel" aria-hidden="true">
        <div className="panel__head">
          <Skeleton width="8.5rem" height="1.25rem" />
          <Skeleton width="10rem" height="1rem" />
        </div>
        <dl className="stats">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="skeleton-stat">
              <dt>
                <Skeleton width="4.5rem" height="0.875rem" />
              </dt>
              <dd>
                <Skeleton width="5.5rem" height="1.75rem" />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="panel" aria-hidden="true">
        <div className="panel__head">
          <Skeleton width="7.5rem" height="1.25rem" />
          <Skeleton width="6rem" height="1rem" />
        </div>
        <div className="skeleton-rows">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="skeleton-row">
              <Skeleton width="35%" height="1rem" />
              <Skeleton width="30%" height="1rem" />
              <Skeleton width="3.5rem" height="1rem" />
            </div>
          ))}
        </div>
      </section>
    </SkeletonRegion>
  );
}

export function AppShellSkeleton({ pathname = ROUTES.DASHBOARD }) {
  let pageSkeleton = <DashboardSkeleton />;
  if (pathname === ROUTES.READINGS) {
    pageSkeleton = <ReadingsSkeleton />;
  } else if (pathname === ROUTES.REPORTS) {
    pageSkeleton = <ReportsSkeleton />;
  }

  return (
    <>
      <header className="app-header" aria-hidden="true">
        <div className="container app-header__inner">
          <Brand />
          <div className="skeleton-header__nav">
            <Skeleton width="5.5rem" height="2rem" />
            <Skeleton width="5.5rem" height="2rem" />
            <Skeleton width="5rem" height="2rem" />
          </div>
          <div className="skeleton-header__account">
            <Skeleton width="3.5rem" height="1rem" />
            <Skeleton width="4.5rem" height="2.25rem" />
          </div>
        </div>
      </header>
      <main className="container">
        <div className="page-header skeleton-page-header" aria-hidden="true">
          <Skeleton width="9rem" height="1.75rem" />
          <Skeleton width="17rem" height="1rem" />
        </div>
        {pageSkeleton}
      </main>
    </>
  );
}

export function AuthSkeleton() {
  return (
    <main className="auth-layout">
      <Brand />
      <section className="card skeleton-auth-card">
        <SkeletonRegion label="Checking your session…">
          <div className="skeleton-rows" aria-hidden="true">
            <Skeleton width="7rem" height="1.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
          </div>
        </SkeletonRegion>
      </section>
    </main>
  );
}
