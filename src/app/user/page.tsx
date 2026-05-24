import Link from "next/link";

export default function UserPage() {
  return (
    <div className="site-shell page-stack">
      <section className="section-header">
        <p className="eyebrow">User area</p>
        <h1>User</h1>
      </section>

      <div className="split-actions">
        <Link className="action-card" href="/user/login">
          <span>User login</span>
        </Link>
        <Link className="action-card" href="/user/dashboard">
          <span>User dashboard</span>
        </Link>
      </div>
    </div>
  );
}
