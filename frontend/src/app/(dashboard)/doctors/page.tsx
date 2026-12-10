"use client";

import { useState } from "react";
import { Plus, Search, Stethoscope } from "lucide-react";

export default function DoctorsPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Hospital Management
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Doctors</h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage doctors, specializations and availability.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800">
          <Plus size={18} />
          Add New Doctor
        </button>
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search doctors..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      {/* Empty State */}
      <div className="flex min-h-max flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mb-4 rounded-2xl bg-blue-50 p-5">
          <Stethoscope size={35} className="text-blue-700" />
        </div>

        <h2 className="text-xl font-bold text-slate-900">Doctor Management</h2>

        <p className="mt-2 max-w-md text-sm text-slate-500">
          Your doctor management workspace is ready. Doctor records will appear
          here.
        </p>
      </div>
    </div>
  );
}
