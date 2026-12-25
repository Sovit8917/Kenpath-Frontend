export default function RouteErrorPage() {
  return (
    <main className="status-page" role="alert">
      <h1>Something went wrong</h1>
      <p>Please reload the page to try again.</p>
      <button type="button" onClick={() => window.location.reload()}>
        Reload
      </button>
    </main>
  );
}
