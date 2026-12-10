import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Stethoscope,
  Building2,
  FileText,
  Pill,
  FlaskConical,
  CreditCard,
  ChartNoAxesCombined,
} from "lucide-react";

export const SIDEBAR_NAVIGATION = [
  {
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        label: "Appointments",
        href: "/appointments",
        icon: CalendarDays,
      },
      {
        label: "Patients",
        href: "/patients",
        icon: Users,
      },
      {
        label: "Doctors",
        href: "/doctors",
        icon: Stethoscope,
      },
      {
        label: "Departments",
        href: "/departments",
        icon: Building2,
      },
    ],
  },
  {
    title: "Clinical",
    items: [
      {
        label: "Medical Records",
        href: "/medical-records",
        icon: FileText,
      },
      {
        label: "Prescriptions",
        href: "/prescriptions",
        icon: Pill,
      },
      {
        label: "Laboratory",
        href: "/laboratory",
        icon: FlaskConical,
      },
    ],
  },
  {
    title: "Administration",
    items: [
      {
        label: "Pharmacy",
        href: "/pharmacy",
        icon: Pill,
      },
      {
        label: "Billing",
        href: "/billing",
        icon: CreditCard,
      },
      {
        label: "Analytics",
        href: "/analytics",
        icon: ChartNoAxesCombined,
      },
    ],
  },
];
