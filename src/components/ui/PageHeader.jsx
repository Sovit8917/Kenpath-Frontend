import { useEffect } from 'react';

export default function PageHeader({ title, description }) {
  useEffect(() => {
    document.title = `${title} · Sweety`;
    return () => {
      document.title = 'Sweety';
    };
  }, [title]);

  return (
    <header className="page-header">
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}
