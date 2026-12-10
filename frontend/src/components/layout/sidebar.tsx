"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Stethoscope,
  Building2,
  ClipboardList,
  Pill,
  FlaskConical,
  Receipt,
  BarChart3,
  Settings,
  ChevronLeft,
} from "lucide-react";

const navigation = [
  {
    label: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "HOSPITAL MANAGEMENT",
    items: [
      {
        name: "Appointments",
        href: "/appointments",
        icon: CalendarDays,
      },
      {
        name: "Patients",
        href: "/patients",
        icon: Users,
      },
      {
        name: "Doctors",
        href: "/doctors",
        icon: Stethoscope,
      },
      {
        name: "Departments",
        href: "/departments",
        icon: Building2,
      },
      {
        name: "Medical Records",
        href: "/medical-records",
        icon: ClipboardList,
      },
    ],
  },
  {
    label: "OPERATIONS",
    items: [
      {
        name: "Prescriptions",
        href: "/prescriptions",
        icon: Pill,
      },
      {
        name: "Laboratory",
        href: "/laboratory",
        icon: FlaskConical,
      },
      {
        name: "Pharmacy",
        href: "/pharmacy",
        icon: Pill,
      },
      {
        name: "Billing",
        href: "/billing",
        icon: Receipt,
      },
      {
        name: "Analytics",
        href: "/analytics",
        icon: BarChart3,
      },
    ],
  },
];

interface SidebarProps {
  onClose?: () => void;
}

export default function Sidebar({ onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-slate-200 bg-white">
      {/* BRAND */}
      <div className="flex h-20 shrink-0 items-center justify-between border-b border-slate-100 px-5">
        <Link
          href="/dashboard"
          onClick={onClose}
          className="flex min-w-0 items-center gap-3"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">
            <Image
              src="/favicon.ico"
              alt="MedCore HMS Logo"
              width={44}
              height={44}
              priority
              unoptimized
              className="h-full w-full object-contain"
            />
          </div>

          <div className="min-w-0">
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
              MedCore <span className="text-blue-800">HMS</span>
            </h1>

            <p className="mt-0.5 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[1.5px] text-slate-400">
              Hospital Management
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={onClose}
          className="ml-2 shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 lg:hidden"
          aria-label="Close sidebar"
        >
          <ChevronLeft size={19} />
        </button>
      </div>

      {/* NAVIGATION */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {navigation.map((section) => (
          <div key={section.label} className="mb-7">
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-slate-400">
              {section.label}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;

                const active =
                  pathname === item.href ||
                  (item.href !== "/dashboard" &&
                    pathname.startsWith(`${item.href}/`));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-all duration-200 ${
                      active
                        ? "bg-blue-50 text-blue-800"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <Icon
                      size={18}
                      strokeWidth={active ? 2.3 : 1.8}
                      className={
                        active
                          ? "text-blue-800"
                          : "text-slate-400 transition group-hover:text-slate-700"
                      }
                    />

                    <span>{item.name}</span>

                    {active && (
                      <span className="ml-auto h-2 w-2 rounded-full bg-blue-700" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* SETTINGS AND PLATFORM INFO */}
      <div className="shrink-0 border-t border-slate-100 p-4">
        <Link
          href="/settings"
          onClick={onClose}
          className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
            pathname === "/settings"
              ? "bg-blue-50 text-blue-800"
              : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
          }`}
        >
          <Settings size={18} />
          Settings
        </Link>

        {/* PLATFORM VERSION */}
        <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/80 p-4">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg bg-white">
              <Image
                src="/favicon.ico"
                alt="MedCore HMS Logo"
                width={28}
                height={28}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>

            <p className="text-xs font-bold text-blue-900">MedCore HMS</p>
          </div>

          <p className="mt-2 text-[11px] leading-relaxed text-blue-700">
            Hospital Management Platform
          </p>

          <div className="mt-3 flex items-center justify-between border-t border-blue-100 pt-3">
            <span className="text-[10px] text-blue-500">Version 1.0.0</span>

            <span className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              System Active
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
