import {
  Users,
  CalendarCheck,
  Stethoscope,
  IndianRupee,
  ArrowUpRight,
  Clock3,
  Plus,
  MoreHorizontal,
  BedDouble,
  Activity,
} from "lucide-react";

import StatCard from "@/components/shared/stat-card";
import AppointmentChart from "@/components/shared/appointment-chart";

const appointments = [
  {
    patient: "Aarav Sharma",
    initials: "AS",
    doctor: "Dr. Rahul Mehta",
    department: "Cardiology",
    time: "09:30 AM",
    status: "Confirmed",
    color: "bg-blue-50 text-blue-700",
  },
  {
    patient: "Priya Verma",
    initials: "PV",
    doctor: "Dr. Neha Kapoor",
    department: "Neurology",
    time: "10:00 AM",
    status: "In Progress",
    color: "bg-amber-50 text-amber-700",
  },
  {
    patient: "Rohan Kumar",
    initials: "RK",
    doctor: "Dr. Amit Singh",
    department: "Orthopedics",
    time: "10:30 AM",
    status: "Completed",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    patient: "Ananya Patel",
    initials: "AP",
    doctor: "Dr. Sneha Rao",
    department: "Dermatology",
    time: "11:00 AM",
    status: "Pending",
    color: "bg-purple-50 text-purple-700",
  },
];

const departments = [
  { name: "Cardiology", count: 42, percent: 84 },
  { name: "Neurology", count: 35, percent: 70 },
  { name: "Orthopedics", count: 28, percent: 56 },
  { name: "Dermatology", count: 23, percent: 46 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-7">
      {/* PAGE HEADER */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
            Hospital Overview
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Welcome back! Here is what is happening at your hospital today.
          </p>
        </div>

        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800">
          <Plus size={17} />
          Add New Patient
        </button>
      </section>

      {/* STATISTICS */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Patients"
          value="2,840"
          change="+12.5%"
          description="vs. last month"
          icon={Users}
          color="bg-blue-50 text-blue-700"
        />

        <StatCard
          title="Appointments Today"
          value="128"
          change="+8.2%"
          description="vs. yesterday"
          icon={CalendarCheck}
          color="bg-purple-50 text-purple-700"
        />

        <StatCard
          title="Active Doctors"
          value="48"
          change="+4.3%"
          description="vs. last month"
          icon={Stethoscope}
          color="bg-emerald-50 text-emerald-700"
        />

        <StatCard
          title="Revenue Today"
          value="₹84,250"
          change="+10.8%"
          description="vs. yesterday"
          icon={IndianRupee}
          color="bg-amber-50 text-amber-700"
        />
      </section>

      {/* ANALYTICS */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AppointmentChart />
        </div>

        {/* DEPARTMENT OVERVIEW */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">Department Overview</h3>

              <p className="mt-1 text-xs text-slate-400">
                Today&apos;s patient distribution
              </p>
            </div>

            <button aria-label="Department options">
              <MoreHorizontal size={20} className="text-slate-400" />
            </button>
          </div>

          <div className="mt-7 space-y-6">
            {departments.map((department) => (
              <div key={department.name}>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-semibold text-slate-700">
                    {department.name}
                  </span>

                  <span className="text-slate-400">
                    {department.count} patients
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{
                      width: `${department.percent}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* HOSPITAL CAPACITY */}
          <div className="mt-8 rounded-xl bg-blue-50 p-4">
            <div className="flex items-center gap-2 text-blue-900">
              <BedDouble size={17} />

              <p className="text-sm font-bold">Hospital Capacity</p>
            </div>

            <p className="mt-3 text-2xl font-bold text-blue-800">76%</p>

            <p className="mt-1 text-xs text-blue-600">
              152 of 200 beds occupied
            </p>
          </div>
        </div>
      </section>

      {/* QUICK INFORMATION */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
            <Activity size={23} />
          </div>

          <div>
            <p className="text-xs text-slate-500">Hospital Operations</p>

            <p className="mt-1 text-sm font-bold text-slate-900">
              All systems operational
            </p>

            <p className="mt-1 text-xs text-emerald-600">
              System status overview
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
            <Clock3 size={23} />
          </div>

          <div>
            <p className="text-xs text-slate-500">Appointment Schedule</p>

            <p className="mt-1 text-sm font-bold text-slate-900">
              128 appointments today
            </p>

            <p className="mt-1 text-xs text-amber-600">Schedule overview</p>
          </div>
        </div>
      </section>

      {/* APPOINTMENT TABLE */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-slate-900">
              Today&apos;s Appointments
            </h3>

            <p className="mt-1 text-xs text-slate-400">
              Patient appointment schedule
            </p>
          </div>

          <button className="flex items-center gap-2 text-xs font-semibold text-blue-700 hover:text-blue-900">
            View all appointments
            <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-max text-left">
            <thead className="bg-slate-50">
              <tr className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-6 py-4">Patient</th>
                <th className="px-6 py-4">Doctor</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Time</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {appointments.map((appointment) => (
                <tr
                  key={appointment.initials}
                  className="transition hover:bg-slate-50/70"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                        {appointment.initials}
                      </div>

                      <span className="whitespace-nowrap text-xs font-semibold text-slate-800">
                        {appointment.patient}
                      </span>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-xs text-slate-600">
                    {appointment.doctor}
                  </td>

                  <td className="px-6 py-4 text-xs text-slate-600">
                    {appointment.department}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Clock3 size={14} className="text-slate-400" />
                      {appointment.time}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] font-semibold ${appointment.color}`}
                    >
                      {appointment.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <button
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      aria-label={`More options for ${appointment.patient}`}
                    >
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-6 py-4">
          <p className="text-xs text-slate-400">
            Showing 4 sample appointments
          </p>
        </div>
      </section>
    </div>
  );
}
