type AuthCardProps = {
  audience: "Admin" | "User";
  dashboardHref: string;
};

export function AuthCard({ audience, dashboardHref }: AuthCardProps) {
  return (
    <section className="auth-card" aria-labelledby={`${audience.toLowerCase()}-login`}>
      <div>
        <p className="eyebrow">{audience} access</p>
        <h2 id={`${audience.toLowerCase()}-login`}>{audience} login</h2>
        <p className="muted">
          This form is ready for Supabase Auth wiring. It currently keeps the
          starter reusable and does not submit credentials.
        </p>
      </div>

      <form className="form-stack" action={dashboardHref}>
        <label className="field">
          <span>Email</span>
          <input type="email" name="email" placeholder="name@example.com" autoComplete="email" />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            autoComplete="current-password"
          />
        </label>

        <button className="button button--primary" type="submit">
          Continue to dashboard
        </button>
      </form>
    </section>
  );
}
