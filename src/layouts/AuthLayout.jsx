import { Outlet } from 'react-router';
import Brand from '@/components/layout/Brand';

export default function AuthLayout() {
  return (
    <main className="auth-layout">
      <Brand />
      <section className="card">
        <Outlet />
      </section>
    </main>
  );
}
