import { AuthGuard } from "@/components/auth-guard";
import { DashboardShell } from "@/components/dashboard-shell";

export default function UserDashboardPage() {
  return (
    <div className="site-shell">
      <DashboardShell
        eyebrow="User dashboard"
        title="User"
        description="Protected user area."
      >
        <AuthGuard loginHref="/user/login">
          <section className="panel panel--empty">
            <h2>User dashboard</h2>
          </section>
        </AuthGuard>
      </DashboardShell>
    </div>
  );
}
