"use client";

import { useMemo, useState } from "react";
import { Activity, Plus, Search, X } from "lucide-react";

type ManagementPageProps = {
  title: string;
  eyebrow: string;
  description: string;
  addLabel: string;
  primaryColumn: string;
  columns: string[];
  initialRows: Record<string, string>[];
};

export default function ManagementPage({
  title,
  eyebrow,
  description,
  addLabel,
  primaryColumn,
  columns,
  initialRows,
}: ManagementPageProps) {
  const [rows, setRows] = useState(initialRows);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");

  const filteredRows = useMemo(
    () =>
      rows.filter((row) =>
        Object.values(row)
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [rows, search],
  );

  function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!newName.trim()) return;

    const newRow: Record<string, string> = {};

    columns.forEach((column) => {
      newRow[column] = "-";
    });

    newRow[primaryColumn] = newName.trim();

    if (columns.includes("Status")) {
      newRow["Status"] = "Pending";
    }

    setRows((previous) => [newRow, ...previous]);
    setNewName("");
    setShowForm(false);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            {eyebrow}
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>

          <p className="mt-2 text-sm text-slate-500">{description}</p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
        >
          <Plus size={18} />
          {addLabel}
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Records</p>
            <Activity className="text-blue-600" size={21} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {rows.length}
          </h2>
          <p className="mt-1 text-xs text-slate-400">Records in this module</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Showing Results</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {filteredRows.length}
          </h2>
          <p className="mt-1 text-xs text-slate-400">Matching your search</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Module Status</p>
          <h2 className="mt-3 text-2xl font-bold text-emerald-600">
            Operational
          </h2>
          <p className="mt-1 text-xs text-slate-400">Management workspace</p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-slate-900">{title} Overview</h2>
            <p className="mt-1 text-xs text-slate-400">
              Manage and review your records
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={18}
              className="absolute left-3 top-3 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${title.toLowerCase()}...`}
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-188 text-left">
            <thead className="bg-slate-50">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column}
                    className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRows.map((row, index) => (
                <tr
                  key={`${row[primaryColumn]}-${index}`}
                  className="transition hover:bg-slate-50"
                >
                  {columns.map((column) => {
                    const value = row[column] || "-";
                    const isStatus = column.toLowerCase() === "status";

                    return (
                      <td
                        key={column}
                        className="px-6 py-4 text-sm text-slate-600"
                      >
                        {isStatus ? (
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                              /active|paid|available|completed|delivered|in stock/i.test(
                                value,
                              )
                                ? "bg-emerald-50 text-emerald-700"
                                : /pending|scheduled|processing|low stock/i.test(
                                      value,
                                    )
                                  ? "bg-amber-50 text-amber-700"
                                  : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {value}
                          </span>
                        ) : column === primaryColumn ? (
                          <span className="font-semibold text-slate-900">
                            {value}
                          </span>
                        ) : (
                          value
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}

              {filteredRows.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-6 py-16 text-center"
                  >
                    <Search className="mx-auto mb-3 text-slate-300" size={30} />
                    <p className="font-semibold text-slate-700">
                      No records found
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Try another search or add a new record.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-400">
          Showing {filteredRows.length} of {rows.length} records
        </div>
      </div>

      {/* Add Record Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">{addLabel}</h2>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Enter the {primaryColumn.toLowerCase()} to create a new record.
            </p>

            <form onSubmit={handleAdd} className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  {primaryColumn}
                </label>

                <input
                  autoFocus
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder={`Enter ${primaryColumn.toLowerCase()}`}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
