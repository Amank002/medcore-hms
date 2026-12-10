import type { ReactNode } from "react";
import DashboardLayout from "@/components/layout/dashboard-layout";
import AuthGuard from "@/components/auth/auth-guard";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <AuthGuard>
      <DashboardLayout>{children}</DashboardLayout>
    </AuthGuard>
  );
}
