import { AuthCard } from "@/components/auth-card";

export default function UserLoginPage() {
  return (
    <div className="site-shell auth-page">
      <AuthCard audience="User" dashboardHref="/user/dashboard" />
    </div>
  );
}
