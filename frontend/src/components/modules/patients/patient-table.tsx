"use client";

import { Eye, Pencil, Trash2, Users, MoreHorizontal } from "lucide-react";

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  phone: string;
  email: string;
  department: string;
  registrationDate: string;
  status: "Active" | "Inactive";
}

interface PatientTableProps {
  patients?: Patient[];
  onView?: (patient: Patient) => void;
  onEdit?: (patient: Patient) => void;
  onDelete?: (patient: Patient) => void;
}

const demoPatients: Patient[] = [
  {
    id: "PT-1001",
    name: "Rahul Sharma",
    age: 32,
    gender: "Male",
    phone: "+91 9876543210",
    email: "rahul@example.com",
    department: "Cardiology",
    registrationDate: "2026-11-25",
    status: "Active",
  },
  {
    id: "PT-1002",
    name: "Priya Verma",
    age: 27,
    gender: "Female",
    phone: "+91 9876543211",
    email: "priya@example.com",
    department: "Neurology",
    registrationDate: "2026-11-24",
    status: "Active",
  },
  {
    id: "PT-1003",
    name: "Amit Kumar",
    age: 45,
    gender: "Male",
    phone: "+91 9876543212",
    email: "amit@example.com",
    department: "Orthopedics",
    registrationDate: "2026-11-22",
    status: "Inactive",
  },
  {
    id: "PT-1004",
    name: "Sneha Patel",
    age: 35,
    gender: "Female",
    phone: "+91 9876543213",
    email: "sneha@example.com",
    department: "Dermatology",
    registrationDate: "2026-11-20",
    status: "Active",
  },
  {
    id: "PT-1005",
    name: "Arjun Singh",
    age: 29,
    gender: "Male",
    phone: "+91 9876543214",
    email: "arjun@example.com",
    department: "General Medicine",
    registrationDate: "2026-11-18",
    status: "Active",
  },
  {
    id: "PT-1006",
    name: "Ananya Das",
    age: 41,
    gender: "Female",
    phone: "+91 9876543215",
    email: "ananya@example.com",
    department: "Cardiology",
    registrationDate: "2026-11-15",
    status: "Inactive",
  },
];

export default function PatientTable({
  patients = demoPatients,
  onView,
  onEdit,
  onDelete,
}: PatientTableProps) {
  const formatDate = (date: string) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* TABLE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Patient Directory
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor registered patients
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700">
          <Users size={17} />
          {patients.length} Patients
        </div>
      </div>

      {/* TABLE */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[46.875rem]text-left">
          <thead className="bg-slate-50">
            <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-5 py-4">Patient</th>
              <th className="px-5 py-4">Patient ID</th>
              <th className="px-5 py-4">Age / Gender</th>
              <th className="px-5 py-4">Contact</th>
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Registered</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {patients.length > 0 ? (
              patients.map((patient) => (
                <tr
                  key={patient.id}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  {/* PATIENT */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                        {patient.name
                          .split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {patient.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {patient.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* ID */}
                  <td className="px-5 py-4">
                    <span className="text-sm font-medium text-blue-700">
                      {patient.id}
                    </span>
                  </td>

                  {/* AGE / GENDER */}
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {patient.age} years
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {patient.gender}
                    </p>
                  </td>

                  {/* CONTACT */}
                  <td className="px-5 py-4">
                    <span className="text-sm text-slate-600">
                      {patient.phone}
                    </span>
                  </td>

                  {/* DEPARTMENT */}
                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
                      {patient.department}
                    </span>
                  </td>

                  {/* DATE */}
                  <td className="px-5 py-4">
                    <span className="text-sm text-slate-600">
                      {formatDate(patient.registrationDate)}
                    </span>
                  </td>

                  {/* STATUS */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        patient.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          patient.status === "Active"
                            ? "bg-emerald-500"
                            : "bg-slate-400"
                        }`}
                      />
                      {patient.status}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onView?.(patient)}
                        title="View patient"
                        aria-label={`View ${patient.name}`}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onEdit?.(patient)}
                        title="Edit patient"
                        aria-label={`Edit ${patient.name}`}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-amber-50 hover:text-amber-700"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete?.(patient)}
                        title="Delete patient"
                        aria-label={`Delete ${patient.name}`}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>

                      <button
                        type="button"
                        title="More options"
                        aria-label={`More options for ${patient.name}`}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100"
                      >
                        <MoreHorizontal size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="px-5 py-16 text-center">
                  <Users size={32} className="mx-auto mb-3 text-slate-300" />
                  <p className="text-sm font-semibold text-slate-700">
                    No patients found
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Try changing your search or filter criteria.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* FOOTER */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
        <p className="text-xs text-slate-500">
          Showing {patients.length} patient records
        </p>

        <span className="text-xs font-medium text-slate-400">
          MedCore HMS · Patient Management
        </span>
      </div>
    </section>
  );
}
