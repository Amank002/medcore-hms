"use client";

import { useMemo, useState } from "react";
import {
  Users,
  UserRoundPlus,
  CalendarDays,
  Activity,
  Search,
  Plus,
  X,
  Download,
  RefreshCw,
  UserRound,
  Phone,
  Mail,
  Building2,
} from "lucide-react";

import PatientTable, {
  type Patient,
} from "@/components/modules/patients/patient-table";

import PatientForm, {
  type PatientFormData,
} from "@/components/modules/patients/patient-form";

// --------------------------------------------------
// INITIAL DEMONSTRATION DATA
// --------------------------------------------------

const initialPatients: Patient[] = [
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

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function calculateAge(dateOfBirth: string): number {
  const birthDate = new Date(`${dateOfBirth}T00:00:00`);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDifference = today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}

// --------------------------------------------------
// MAIN PATIENT PAGE
// --------------------------------------------------

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);

  const [searchQuery, setSearchQuery] = useState("");

  const [departmentFilter, setDepartmentFilter] = useState("All");

  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);

  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  // ------------------------------------------------
  // FILTER PATIENTS
  // ------------------------------------------------

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const query = searchQuery.toLowerCase().trim();

      const matchesSearch =
        patient.name.toLowerCase().includes(query) ||
        patient.id.toLowerCase().includes(query) ||
        patient.phone.includes(query) ||
        patient.email.toLowerCase().includes(query);

      const matchesDepartment =
        departmentFilter === "All" || patient.department === departmentFilter;

      const matchesStatus =
        statusFilter === "All" || patient.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [patients, searchQuery, departmentFilter, statusFilter]);

  // ------------------------------------------------
  // STATISTICS
  // ------------------------------------------------

  const totalPatients = patients.length;

  const activePatients = patients.filter(
    (patient) => patient.status === "Active",
  ).length;

  const inactivePatients = patients.filter(
    (patient) => patient.status === "Inactive",
  ).length;

  const femalePatients = patients.filter(
    (patient) => patient.gender === "Female",
  ).length;

  // ------------------------------------------------
  // REGISTER PATIENT
  // ------------------------------------------------

  const handleRegisterPatient = (data: PatientFormData) => {
    const newPatient: Patient = {
      id: `PT-${String(Date.now()).slice(-6)}`,

      name: `${data.firstName.trim()} ${data.lastName.trim()}`,

      age: calculateAge(data.dateOfBirth),

      gender:
        data.gender === "Prefer not to say"
          ? "Other"
          : (data.gender as Patient["gender"]),

      phone: data.phone,

      email: data.email || "Not provided",

      department: data.department,

      registrationDate: new Date().toISOString().split("T")[0],

      status: "Active",
    };

    setPatients((previous) => [newPatient, ...previous]);

    setShowForm(false);
  };

  // ------------------------------------------------
  // DELETE PATIENT
  // ------------------------------------------------

  const handleDeletePatient = (patient: Patient) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${patient.name}?`,
    );

    if (!confirmed) return;

    setPatients((previous) =>
      previous.filter((item) => item.id !== patient.id),
    );
  };

  // ------------------------------------------------
  // VIEW PATIENT
  // ------------------------------------------------

  const handleViewPatient = (patient: Patient) => {
    setSelectedPatient(patient);
  };

  // ------------------------------------------------
  // RESET FILTERS
  // ------------------------------------------------

  const handleResetFilters = () => {
    setSearchQuery("");
    setDepartmentFilter("All");
    setStatusFilter("All");
  };

  // ------------------------------------------------
  // EXPORT CSV
  // ------------------------------------------------

  const handleExport = () => {
    const headers = [
      "Patient ID",
      "Name",
      "Age",
      "Gender",
      "Phone",
      "Email",
      "Department",
      "Registration Date",
      "Status",
    ];

    const escapeCSV = (value: string | number) =>
      `"${String(value).replace(/"/g, '""')}"`;

    const rows = filteredPatients.map((patient) =>
      [
        patient.id,
        patient.name,
        patient.age,
        patient.gender,
        patient.phone,
        patient.email,
        patient.department,
        patient.registrationDate,
        patient.status,
      ]
        .map(escapeCSV)
        .join(","),
    );

    const csv = [headers.join(","), ...rows].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "medcore-patients.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  // ------------------------------------------------
  // PAGE UI
  // ------------------------------------------------

  return (
    <div className="min-h-screen space-y-7 bg-slate-50/50 p-4 md:p-7">
      {/* PAGE HEADING */}
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-700">
            <Users size={16} />
            Hospital Management
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Patients
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage patient records, registration and medical information.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <Download size={17} />
            Export CSV
          </button>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
          >
            <Plus size={19} />
            Add New Patient
          </button>
        </div>
      </div>

      {/* STATISTICS CARDS */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {/* TOTAL */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Total Patients
            </span>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <Users size={21} />
            </div>
          </div>

          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            {totalPatients.toLocaleString("en-IN")}
          </h2>

          <p className="mt-2 text-xs text-slate-400">All registered patients</p>
        </div>

        {/* ACTIVE */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Active Patients
            </span>

            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
              <Activity size={21} />
            </div>
          </div>

          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            {activePatients}
          </h2>

          <p className="mt-2 text-xs text-emerald-600">
            Currently active records
          </p>
        </div>

        {/* INACTIVE */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Inactive Patients
            </span>

            <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
              <CalendarDays size={21} />
            </div>
          </div>

          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            {inactivePatients}
          </h2>

          <p className="mt-2 text-xs text-slate-400">
            Inactive patient records
          </p>
        </div>

        {/* FEMALE */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Female Patients
            </span>

            <div className="rounded-xl bg-purple-50 p-3 text-purple-700">
              <UserRoundPlus size={21} />
            </div>
          </div>

          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            {femalePatients}
          </h2>

          <p className="mt-2 text-xs text-slate-400">Female patient records</p>
        </div>
      </div>

      {/* REGISTRATION FORM */}
      {showForm && (
        <div id="patient-registration" className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              New Patient Registration
            </h2>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              aria-label="Close registration form"
            >
              <X size={20} />
            </button>
          </div>

          <PatientForm
            onSubmit={handleRegisterPatient}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      {/* PATIENT DIRECTORY */}
      {!showForm && (
        <section className="space-y-5">
          {/* SEARCH AND FILTERS */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Patient Directory
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Search and manage registered patient records.
                </p>
              </div>

              <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                {filteredPatients.length} Results
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
              {/* SEARCH */}
              <div className="relative lg:col-span-2">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search by name, ID, phone or email..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* DEPARTMENT FILTER */}
              <select
                value={departmentFilter}
                onChange={(event) => setDepartmentFilter(event.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500"
              >
                <option value="All">All Departments</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="Dermatology">Dermatology</option>
                <option value="General Medicine">General Medicine</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Gynecology">Gynecology</option>
                <option value="Ophthalmology">Ophthalmology</option>
              </select>

              {/* STATUS FILTER */}
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* RESET FILTERS */}
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleResetFilters}
                className="flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-blue-700"
              >
                <RefreshCw size={14} />
                Reset Filters
              </button>
            </div>
          </div>

          {/* PATIENT TABLE */}
          <PatientTable
            patients={filteredPatients}
            onView={handleViewPatient}
            onDelete={handleDeletePatient}
          />
        </section>
      )}

      {/* PATIENT DETAILS MODAL */}
      {selectedPatient && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPatient(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="patient-details-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Patient Information
                </p>

                <h2
                  id="patient-details-title"
                  className="mt-2 text-xl font-bold text-slate-900"
                >
                  Patient Details
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPatient(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close patient details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-4 rounded-xl bg-slate-50 p-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-700">
                {selectedPatient.name
                  .split(" ")
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")}
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  {selectedPatient.name}
                </h3>

                <p className="mt-1 text-sm text-blue-700">
                  {selectedPatient.id}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {selectedPatient.status}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-center gap-3">
                <UserRound className="text-slate-400" size={18} />
                <span className="text-sm text-slate-600">
                  {selectedPatient.age} years · {selectedPatient.gender}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-slate-400" size={18} />
                <span className="text-sm text-slate-600">
                  {selectedPatient.phone}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-slate-400" size={18} />
                <span className="break-all text-sm text-slate-600">
                  {selectedPatient.email}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Building2 className="text-slate-400" size={18} />
                <span className="text-sm text-slate-600">
                  {selectedPatient.department}
                </span>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-400">Registration Date</p>

                <p className="mt-1 text-sm font-medium text-slate-700">
                  {new Date(
                    `${selectedPatient.registrationDate}T00:00:00`,
                  ).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedPatient(null)}
              className="mt-6 w-full rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
