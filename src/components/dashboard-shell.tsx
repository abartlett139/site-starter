import Link from "next/link";

type DashboardShellProps = {
  title: string;
  eyebrow: string;
  description: string;
  children: React.ReactNode;
};

export function DashboardShell({
  title,
  eyebrow,
  description,
  children,
}: DashboardShellProps) {
  return (
    <section className="dashboard-shell">
      <aside className="dashboard-sidebar" aria-label={`${title} navigation`}>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="muted">{description}</p>
        </div>

        <nav className="dashboard-nav">
          <Link href="/">Home</Link>
          <Link href="/user">User area</Link>
          <Link href="/admin">Admin area</Link>
        </nav>
      </aside>

      <div className="dashboard-content">{children}</div>
    </section>
  );
}
