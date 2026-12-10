import { Users, UserCheck, UserPlus, UserRoundX } from "lucide-react";

interface PatientStatsProps {
  totalPatients?: number;
  activePatients?: number;
  newPatients?: number;
  inactivePatients?: number;
}

export default function PatientStats({
  totalPatients = 2840,
  activePatients = 2610,
  newPatients = 124,
  inactivePatients = 106,
}: PatientStatsProps) {
  const stats = [
    {
      title: "Total Patients",
      value: totalPatients.toLocaleString("en-IN"),
      description: "All registered patients",
      icon: Users,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Active Patients",
      value: activePatients.toLocaleString("en-IN"),
      description: "Currently active records",
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "New Patients",
      value: newPatients.toLocaleString("en-IN"),
      description: "New registrations",
      icon: UserPlus,
      color: "bg-purple-50 text-purple-700",
    },
    {
      title: "Inactive Patients",
      value: inactivePatients.toLocaleString("en-IN"),
      description: "Inactive patient records",
      icon: UserRoundX,
      color: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                  {stat.value}
                </h3>
              </div>

              <div className={`rounded-xl p-3 ${stat.color}`}>
                <Icon size={22} />
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-400">{stat.description}</p>
          </div>
        );
      })}
    </div>
  );
}
