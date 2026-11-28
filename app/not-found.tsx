export default function NotFound() {
  return (
    <main className="lost">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-index">404</span>
          <span className="eyebrow-line" aria-hidden="true" />
          Not found
        </p>
        <h1>
          This page doesn&apos;t exist. <em>The work does.</em>
        </h1>
        <a href="/" className="btn btn-accent">
          Back to the homepage
        </a>
      </div>
    </main>
  );
}
