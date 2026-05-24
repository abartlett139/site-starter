"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase";

type AuthCardProps = {
  audience: "Admin" | "User";
  dashboardHref: string;
};

export function AuthCard({ audience, dashboardHref }: AuthCardProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const supabase = createSupabaseBrowserClient();

    if (!supabase) {
      setMessage("Add your Supabase URL and anon key to .env.local first.");
      return;
    }

    setIsLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setIsLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    router.push(dashboardHref);
    router.refresh();
  }

  return (
    <section className="auth-card" aria-labelledby={`${audience.toLowerCase()}-login`}>
      <div>
        <p className="eyebrow">{audience} access</p>
        <h2 id={`${audience.toLowerCase()}-login`}>{audience} login</h2>
      </div>

      <form className="form-stack" onSubmit={handleSubmit}>
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            placeholder="name@example.com"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>

        <button className="button button--primary" type="submit" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign in"}
        </button>

        {!hasSupabaseConfig() ? (
          <p className="form-message">Supabase is not connected.</p>
        ) : null}
        {message ? <p className="form-message">{message}</p> : null}
      </form>
    </section>
  );
}
