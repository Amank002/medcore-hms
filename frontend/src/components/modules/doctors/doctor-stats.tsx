import { Users, UserCheck, UserX, Stethoscope } from "lucide-react";
import type { Doctor } from "@/types/doctor";

interface DoctorStatsProps {
  doctors: Doctor[];
}

export default function DoctorStats({ doctors }: DoctorStatsProps) {
  const total = doctors.length;
  const available = doctors.filter(
    (doctor) => doctor.status === "Available",
  ).length;
  const unavailable = doctors.filter(
    (doctor) => doctor.status === "Unavailable",
  ).length;

  const departments = new Set(doctors.map((doctor) => doctor.department)).size;

  const stats = [
    {
      title: "Total Doctors",
      value: total,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Available Doctors",
      value: available,
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Unavailable",
      value: unavailable,
      icon: UserX,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Departments Covered",
      value: departments,
      icon: Stethoscope,
      color: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{stat.title}</p>

              <div className={`rounded-xl p-3 ${stat.color}`}>
                <Icon size={21} />
              </div>
            </div>

            <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
              {stat.value}
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Current doctor records
            </p>
          </div>
        );
      })}
    </div>
  );
}
