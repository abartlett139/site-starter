import Link from "next/link";

export default function AdminPage() {
  return (
    <div className="site-shell page-stack">
      <section className="section-header">
        <p className="eyebrow">Admin area</p>
        <h1>Project administration starter</h1>
        <p>
          Keep this section generic until each new project defines roles,
          permissions, and content management needs.
        </p>
      </section>

      <div className="split-actions">
        <Link className="action-card" href="/admin/login">
          <span>Admin login</span>
          <small>Supabase Auth placeholder for admin access.</small>
        </Link>
        <Link className="action-card" href="/admin/dashboard">
          <span>Admin dashboard</span>
          <small>Reusable overview layout for protected admin tools.</small>
        </Link>
      </div>
    </div>
  );
}
