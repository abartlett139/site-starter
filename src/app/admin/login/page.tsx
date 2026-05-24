import { AuthCard } from "@/components/auth-card";

export default function AdminLoginPage() {
  return (
    <div className="site-shell auth-page">
      <AuthCard audience="Admin" dashboardHref="/admin/dashboard" />
    </div>
  );
}
