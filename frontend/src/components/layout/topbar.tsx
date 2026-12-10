"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  Search,
  Menu,
  ChevronDown,
  User,
  Settings,
  LogOut,
  X,
  Users,
  Stethoscope,
  CalendarDays,
  Building2,
  FileText,
  Pill,
  FlaskConical,
  ChartNoAxesCombined,
  LayoutDashboard,
} from "lucide-react";

import { useAuthStore } from "@/store";
import { authService } from "@/services/auth.service";

interface TopbarProps {
  onMenuClick: () => void;
}

const searchItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    keywords: "home overview",
    icon: LayoutDashboard,
  },
  {
    label: "Patients",
    path: "/patients",
    keywords: "patient registration records",
    icon: Users,
  },
  {
    label: "Doctors",
    path: "/doctors",
    keywords: "doctor physicians medical staff",
    icon: Stethoscope,
  },
  {
    label: "Appointments",
    path: "/appointments",
    keywords: "booking schedule visits",
    icon: CalendarDays,
  },
  {
    label: "Departments",
    path: "/departments",
    keywords: "hospital departments",
    icon: Building2,
  },
  {
    label: "Medical Records",
    path: "/medical-records",
    keywords: "patient history records",
    icon: FileText,
  },
  {
    label: "Prescriptions",
    path: "/prescriptions",
    keywords: "medicines prescription",
    icon: FileText,
  },
  {
    label: "Pharmacy",
    path: "/pharmacy",
    keywords: "medicine drugs pharmacy",
    icon: Pill,
  },
  {
    label: "Laboratory",
    path: "/laboratory",
    keywords: "lab tests reports",
    icon: FlaskConical,
  },
  {
    label: "Billing",
    path: "/billing",
    keywords: "payments invoices fees",
    icon: FileText,
  },
  {
    label: "Analytics",
    path: "/analytics",
    keywords: "reports statistics",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Account Settings",
    path: "/settings",
    keywords: "settings preferences account",
    icon: Settings,
  },
  {
    label: "My Profile",
    path: "/profile",
    keywords: "profile personal information",
    icon: User,
  },
];

export default function Topbar({ onMenuClick }: TopbarProps) {
  const router = useRouter();

  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Authentication store
  const user = useAuthStore((state) => state.user);
  const accessToken = useAuthStore((state) => state.accessToken);
  const refreshToken = useAuthStore((state) => state.refreshToken);
  const logout = useAuthStore((state) => state.logout);

  // User details
  const userName = user?.name || "Hospital User";
  const userEmail = user?.email || "";
  const userRole = user?.role || "staff";

  const roleLabel: Record<string, string> = {
    admin: "Administrator",
    doctor: "Doctor",
    receptionist: "Receptionist",
    staff: "Hospital Staff",
  };

  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  // Search filtering
  const filteredItems = searchItems.filter((item) =>
    `${item.label} ${item.keywords}`
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase()),
  );

  // Close menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }

      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Navigate to a dashboard page
  const handleSearchSelect = (path: string) => {
    router.push(path);
    setSearchQuery("");
    setSearchOpen(false);
  };

  // Search keyboard shortcuts
  const handleSearchKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Escape") {
      setSearchOpen(false);
      setSearchQuery("");
    }

    if (event.key === "Enter" && filteredItems.length > 0) {
      handleSearchSelect(filteredItems[0].path);
    }
  };

  // My Profile
  const handleProfile = () => {
    setProfileOpen(false);
    router.push("/profile");
  };

  // Account Settings
  const handleSettings = () => {
    setProfileOpen(false);
    router.push("/settings");
  };

  // Sign Out
  const handleSignOut = async () => {
    if (signingOut) return;

    setSigningOut(true);
    setProfileOpen(false);

    try {
      if (accessToken && refreshToken) {
        await authService.logout(accessToken, refreshToken);
      }
    } catch (error) {
      console.error("Backend logout failed:", error);
    } finally {
      logout();
      router.replace("/login");
      router.refresh();
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:px-8">
      {/* LEFT SECTION */}
      <div className="flex min-w-0 items-center gap-4">
        {/* MOBILE MENU */}
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        {/* GLOBAL SEARCH */}
        <div className="relative hidden w-64 sm:block lg:w-80" ref={searchRef}>
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 transition focus-within:border-blue-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
            <Search size={17} className="shrink-0 text-slate-400" />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search pages..."
              className="w-full bg-transparent text-xs outline-none placeholder:text-slate-400"
              aria-label="Search dashboard pages"
              aria-controls="dashboard-search-results"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSearchOpen(false);
                }}
                className="text-slate-400 transition hover:text-slate-700"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}

            {!searchQuery && (
              <span className="rounded border bg-white px-1.5 py-0.5 text-[10px] text-slate-400">
                /
              </span>
            )}
          </div>

          {/* SEARCH RESULTS */}
          {searchOpen && searchQuery.trim() && (
            <div className="absolute left-0 top-14 z-50 max-h-80 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Search Results
              </p>

              {filteredItems.length > 0 ? (
                filteredItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => handleSearchSelect(item.path)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-xs text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Icon size={17} className="shrink-0 text-slate-400" />

                      <span>{item.label}</span>
                    </button>
                  );
                })
              ) : (
                <div className="px-3 py-6 text-center">
                  <Search size={22} className="mx-auto mb-2 text-slate-300" />

                  <p className="text-xs font-medium text-slate-600">
                    No matching pages found
                  </p>

                  <p className="mt-1 text-[10px] text-slate-400">
                    Try searching for another page.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex shrink-0 items-center gap-3 md:gap-5">
        {/* NOTIFICATIONS */}
        <button
          type="button"
          className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100"
          aria-label="Notifications"
        >
          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
        </button>

        <div className="h-8 w-px bg-slate-200" />

        {/* PROFILE MENU */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((open) => !open)}
            className="flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-slate-50"
            aria-expanded={profileOpen}
            aria-haspopup="menu"
          >
            <div className="hidden text-right sm:block">
              <p className="text-xs font-bold text-slate-800">{userName}</p>

              <p className="mt-1 text-[10px] capitalize text-slate-400">
                {roleLabel[userRole] || userRole}
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-800">
              {initials || "U"}
            </div>

            <ChevronDown
              size={15}
              className={`hidden text-slate-400 transition-transform sm:block ${
                profileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* DROPDOWN */}
          {profileOpen && (
            <div
              role="menu"
              className="absolute right-0 top-14 z-50 w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
            >
              {/* USER INFORMATION */}
              <div className="border-b border-slate-100 px-3 py-3">
                <p className="truncate text-sm font-bold text-slate-800">
                  {userName}
                </p>

                <p className="mt-1 truncate text-xs text-slate-400">
                  {userEmail}
                </p>

                <p className="mt-2 text-[10px] font-medium text-blue-600">
                  {roleLabel[userRole] || userRole}
                </p>
              </div>

              {/* MY PROFILE */}
              <button
                type="button"
                role="menuitem"
                onClick={handleProfile}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-xs text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
              >
                <User size={16} />
                My Profile
              </button>

              {/* ACCOUNT SETTINGS */}
              <button
                type="button"
                role="menuitem"
                onClick={handleSettings}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-xs text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
              >
                <Settings size={16} />
                Account Settings
              </button>

              <div className="my-1 border-t border-slate-100" />

              {/* SIGN OUT */}
              <button
                type="button"
                role="menuitem"
                onClick={handleSignOut}
                disabled={signingOut}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-xs text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <LogOut size={16} />

                {signingOut ? "Signing out..." : "Sign Out"}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
