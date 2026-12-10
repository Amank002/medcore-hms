"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";

export interface PatientFiltersState {
  search: string;
  gender: string;
  status: string;
}

interface PatientFiltersProps {
  filters: PatientFiltersState;
  onFiltersChange: (filters: PatientFiltersState) => void;
}

export default function PatientFilters({
  filters,
  onFiltersChange,
}: PatientFiltersProps) {
  const updateFilter = (key: keyof PatientFiltersState, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      search: "",
      gender: "all",
      status: "all",
    });
  };

  const hasActiveFilters =
    filters.search !== "" ||
    filters.gender !== "all" ||
    filters.status !== "all";

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-blue-700" />

          <h3 className="text-sm font-bold text-slate-900">Patient Filters</h3>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700"
          >
            <X size={14} />
            Clear filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* SEARCH */}
        <div className="relative md:col-span-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            value={filters.search}
            onChange={(event) => updateFilter("search", event.target.value)}
            placeholder="Search name, patient ID or phone..."
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* GENDER */}
        <div>
          <select
            value={filters.gender}
            onChange={(event) => updateFilter("gender", event.target.value)}
            aria-label="Filter by gender"
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="all">All Genders</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* STATUS */}
        <div>
          <select
            value={filters.status}
            onChange={(event) => updateFilter("status", event.target.value)}
            aria-label="Filter by patient status"
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>
    </section>
  );
}
