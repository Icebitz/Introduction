import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-band not-found">
      <p className="section-label">404</p>
      <h1>Page not found</h1>
      <p className="hero-text">That address is not part of this site.</p>
      <Link className="button primary" href="/">
        Back to the introduction
      </Link>
    </main>
  );
}
