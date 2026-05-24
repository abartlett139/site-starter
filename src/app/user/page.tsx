import Link from "next/link";

export default function UserPage() {
  return (
    <div className="site-shell page-stack">
      <section className="section-header">
        <p className="eyebrow">User area</p>
        <h1>Account starter</h1>
        <p>
          A simple reusable account section for profile, settings, saved items,
          billing, or whatever the next project needs.
        </p>
      </section>

      <div className="split-actions">
        <Link className="action-card" href="/user/login">
          <span>User login</span>
          <small>Supabase Auth placeholder for customer access.</small>
        </Link>
        <Link className="action-card" href="/user/dashboard">
          <span>User dashboard</span>
          <small>Reusable private account dashboard scaffold.</small>
        </Link>
      </div>
    </div>
  );
}
