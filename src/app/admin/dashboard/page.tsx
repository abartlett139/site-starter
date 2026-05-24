import { DashboardCard, DashboardShell } from "@/components/dashboard-shell";

const cards = [
  { title: "Users", value: "0", note: "Connect Supabase profiles later" },
  { title: "Records", value: "0", note: "Replace with project data" },
  { title: "Tasks", value: "0", note: "Use for admin workflows" },
];

export default function AdminDashboardPage() {
  return (
    <div className="site-shell">
      <DashboardShell
        eyebrow="Admin dashboard"
        title="Admin overview"
        description="A protected dashboard scaffold for project owners, staff, or moderators."
      >
        <div className="dashboard-grid">
          {cards.map((card) => (
            <DashboardCard key={card.title} {...card} />
          ))}
        </div>

        <section className="panel">
          <p className="eyebrow">Next steps</p>
          <h2>Wire in real admin data</h2>
          <p>
            Add Supabase auth guards, role checks, and project-specific admin
            modules when this starter is copied into a real app.
          </p>
        </section>
      </DashboardShell>
    </div>
  );
}
