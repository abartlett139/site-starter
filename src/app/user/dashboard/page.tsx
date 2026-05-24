import { DashboardCard, DashboardShell } from "@/components/dashboard-shell";

const cards = [
  { title: "Profile", value: "Ready", note: "Add account fields later" },
  { title: "Activity", value: "0", note: "Replace with user events" },
  { title: "Settings", value: "Base", note: "Project preferences go here" },
];

export default function UserDashboardPage() {
  return (
    <div className="site-shell">
      <DashboardShell
        eyebrow="User dashboard"
        title="Account overview"
        description="A private user dashboard scaffold for profiles, settings, and account data."
      >
        <div className="dashboard-grid">
          {cards.map((card) => (
            <DashboardCard key={card.title} {...card} />
          ))}
        </div>

        <section className="panel">
          <p className="eyebrow">Next steps</p>
          <h2>Connect account features</h2>
          <p>
            Add Supabase session checks, profile data, and project-specific user
            actions once the starter becomes a real application.
          </p>
        </section>
      </DashboardShell>
    </div>
  );
}
