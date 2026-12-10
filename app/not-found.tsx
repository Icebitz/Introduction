import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section not-found">
      <div className="shell contact-inner">
        <p className="eyebrow">404</p>
        <h1 className="contact-title">
          Page <em>not found.</em>
        </h1>
        <p className="contact-lede">That address is not part of this site.</p>
        <Link className="btn btn-primary" href="/">
          Back home
        </Link>
      </div>
    </main>
  );
}
