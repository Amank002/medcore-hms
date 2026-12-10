"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", appointments: 42 },
  { day: "Tue", appointments: 58 },
  { day: "Wed", appointments: 49 },
  { day: "Thu", appointments: 73 },
  { day: "Fri", appointments: 64 },
  { day: "Sat", appointments: 86 },
  { day: "Sun", appointments: 35 },
];

export default function AppointmentChart() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Appointment Overview
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            Weekly appointment statistics
          </p>
        </div>

        <span className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600">
          Last 7 days
        </span>
      </div>

      <div className="h-20 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={34}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#edf0f5"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />

            <Tooltip
              cursor={{ fill: "#eff6ff" }}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
                fontSize: "12px",
              }}
            />

            <Bar dataKey="appointments" fill="#2563eb" radius={[7, 7, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
