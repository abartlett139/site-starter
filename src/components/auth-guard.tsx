"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase";

type AuthGuardProps = {
  children: React.ReactNode;
  loginHref: string;
  requireAdmin?: boolean;
};

export function AuthGuard({ children, loginHref, requireAdmin }: AuthGuardProps) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "setup" | "denied">(
    hasSupabaseConfig() ? "loading" : "setup",
  );

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();

    if (!supabase) {
      return;
    }

    supabase.auth.getUser().then(({ data, error }) => {
      if (error || !data.user) {
        router.replace(loginHref);
        return;
      }

      const isAdmin =
        data.user.app_metadata?.role === "admin" ||
        data.user.user_metadata?.role === "admin";

      if (requireAdmin && !isAdmin) {
        setStatus("denied");
        return;
      }

      setUser(data.user);
      setStatus("ready");
    });
  }, [loginHref, requireAdmin, router]);

  async function handleSignOut() {
    const supabase = createSupabaseBrowserClient();
    await supabase?.auth.signOut();
    router.replace(loginHref);
  }

  if (!hasSupabaseConfig() || status === "setup") {
    return (
      <section className="panel">
        <h2>Supabase setup required</h2>
        <p>
          Add your Supabase URL and anon key to `.env.local`, then restart the
          dev server.
        </p>
      </section>
    );
  }

  if (status === "loading") {
    return (
      <section className="panel">
        <h2>Loading</h2>
      </section>
    );
  }

  if (status === "denied") {
    return (
      <section className="panel">
        <h2>Admin access required</h2>
        <button
          className="button button--secondary"
          type="button"
          onClick={handleSignOut}
        >
          Sign out
        </button>
      </section>
    );
  }

  return (
    <div className="dashboard-protected">
      <div className="dashboard-toolbar">
        <span>{user?.email}</span>
        <button
          className="button button--secondary"
          type="button"
          onClick={handleSignOut}
        >
          Sign out
        </button>
      </div>
      {children}
    </div>
  );
}
