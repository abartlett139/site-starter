import Link from "next/link";
import { getSupabaseSetupStatus } from "@/lib/supabase";

export default function Home() {
  return (
    <div className="site-shell page-stack">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Reusable project base</p>
          <h1>Start every project with the same clean foundation.</h1>
          <p>
            A minimal Next.js starter with public layout, admin and user auth
            entry points, dashboards, Supabase-ready configuration, and a tidy
            CSS system you can adapt per project.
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

        <div className="starter-panel" aria-label="Starter checklist">
          <p className="eyebrow">Included</p>
          <ul className="feature-list">
            <li>Header and footer layout</li>
            <li>User and admin login screens</li>
            <li>User and admin dashboard screens</li>
            <li>Supabase environment placeholder</li>
            <li>Reusable CSS tokens and components</li>
          </ul>
        </div>
      </section>

      <section className="status-band">
        <div>
          <p className="eyebrow">Supabase status</p>
          <h2>Ready to connect later</h2>
        </div>
        <p>{getSupabaseSetupStatus()}</p>
      </section>
    </div>
  );
}
