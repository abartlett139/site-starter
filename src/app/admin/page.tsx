import Link from "next/link";

export default function AdminPage() {
  return (
    <div className="site-shell page-stack">
      <section className="section-header">
        <p className="eyebrow">Admin area</p>
        <h1>Admin</h1>
      </section>

      <div className="split-actions">
        <Link className="action-card" href="/admin/login">
          <span>Admin login</span>
        </Link>
        <Link className="action-card" href="/admin/dashboard">
          <span>Admin dashboard</span>
        </Link>
      </div>
    </div>
  );
}
