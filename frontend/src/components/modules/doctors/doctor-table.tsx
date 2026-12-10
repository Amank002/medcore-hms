import { Eye, Pencil, Trash2, Mail, Phone, MoreHorizontal } from "lucide-react";
import type { Doctor } from "@/types/doctor";

interface DoctorTableProps {
  doctors: Doctor[];
  onView: (doctor: Doctor) => void;
  onEdit: (doctor: Doctor) => void;
  onDelete: (doctor: Doctor) => void;
}

export default function DoctorTable({
  doctors,
  onView,
  onEdit,
  onDelete,
}: DoctorTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 p-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Doctor Directory</h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage hospital doctors and their information
          </p>
        </div>

        <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
          {doctors.length} Doctors
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-max text-left">
          <thead className="bg-slate-50">
            <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-5 py-4">Doctor</th>
              <th className="px-5 py-4">Specialization</th>
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Experience</th>
              <th className="px-5 py-4">Consultation</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {doctors.map((doctor) => (
              <tr key={doctor.id} className="transition hover:bg-slate-50/80">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                      {doctor.name
                        .split(" ")
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join("")
                        .toUpperCase()}
                    </div>

                    <div>
                      <p className="font-semibold text-slate-800">
                        {doctor.name}
                      </p>
                      <p className="text-xs text-slate-400">{doctor.id}</p>
                      <div className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                        <Mail size={11} />
                        {doctor.email}
                      </div>
                      <div className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                        <Phone size={11} />
                        {doctor.phone}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-4 text-sm font-medium text-slate-700">
                  {doctor.specialization}
                </td>

                <td className="px-5 py-4">
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600">
                    {doctor.department}
                  </span>
                </td>

                <td className="px-5 py-4 text-sm text-slate-600">
                  {doctor.experience} years
                </td>

                <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                  ₹{doctor.consultationFee.toLocaleString("en-IN")}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                      doctor.status === "Available"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        doctor.status === "Available"
                          ? "bg-emerald-500"
                          : "bg-amber-500"
                      }`}
                    />
                    {doctor.status}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => onView(doctor)}
                      title="View doctor"
                      className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onEdit(doctor)}
                      title="Edit doctor"
                      className="rounded-lg p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-600"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(doctor)}
                      title="Delete doctor"
                      className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {doctors.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-16 text-center">
                  <div className="flex flex-col items-center">
                    <MoreHorizontal size={32} className="text-slate-300" />
                    <p className="mt-3 font-semibold text-slate-700">
                      No doctors found
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Try changing your search or filters.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-400">
        Showing {doctors.length} doctor records
      </div>
    </div>
  );
}
