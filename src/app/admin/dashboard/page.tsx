import { AuthGuard } from "@/components/auth-guard";
import { DashboardShell } from "@/components/dashboard-shell";

export default function AdminDashboardPage() {
  return (
    <div className="site-shell">
      <DashboardShell
        eyebrow="Admin dashboard"
        title="Admin"
        description="Protected admin area."
      >
        <AuthGuard loginHref="/admin/login" requireAdmin>
          <section className="panel panel--empty">
            <h2>Admin dashboard</h2>
          </section>
        </AuthGuard>
      </DashboardShell>
    </div>
  );
}
