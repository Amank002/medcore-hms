"use client";

import { useState } from "react";
import Sidebar from "./sidebar";
import Topbar from "./topbar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f6f8fc]">
      {/* DESKTOP SIDEBAR */}
      <div className="fixed inset-y-0 left-0 z-40 hidden lg:block">
        <Sidebar />
      </div>

      {/* MOBILE SIDEBAR */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* BACKDROP */}
          <button
            className="absolute inset-0 bg-slate-950/40"
            onClick={closeSidebar}
            aria-label="Close navigation"
          />

          {/* SIDEBAR PANEL */}
          <div className="relative h-full w-64">
            <Sidebar onClose={closeSidebar} />
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <div className="min-h-screen lg:pl-64">
        {/* TOPBAR */}
        <Topbar onMenuClick={() => setSidebarOpen(true)} />

        {/* PAGE CONTENT */}
        <main className="mx-auto w-full max-w-[1600px] p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
