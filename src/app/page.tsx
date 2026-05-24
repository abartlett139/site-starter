import Link from "next/link";

export default function Home() {
  return (
    <div className="site-shell page-stack">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">DAMG template</p>
          <h1>Build from a clean foundation.</h1>
          <p>
            A branded empty starter with Next.js, Supabase Auth, admin access,
            user access, and a reusable design system.
          </p>
          <div className="button-row">
            <Link className="button button--primary" href="/user/login">
              User login
            </Link>
            <Link className="button button--secondary" href="/admin/login">
              Admin login
            </Link>
          </div>
        </div>

        <div className="starter-panel" aria-label="Template brand">
          <p className="eyebrow">Created by DAMG</p>
          <h2>Ready for your next project.</h2>
        </div>
      </section>
    </div>
  );
}
