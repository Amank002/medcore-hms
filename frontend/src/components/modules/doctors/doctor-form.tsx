"use client";

import { useState } from "react";
import { X, UserRound, Save } from "lucide-react";
import type { Doctor, DoctorFormData } from "@/types/doctor";

interface DoctorFormProps {
  initialDoctor?: Doctor | null;
  mode: "add" | "edit" | "view";
  onClose: () => void;
  onSubmit: (data: DoctorFormData) => void;
}

const departments = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Dermatology",
  "Pediatrics",
  "General Medicine",
  "Emergency",
  "Gynecology",
];

const emptyForm: DoctorFormData = {
  name: "",
  email: "",
  phone: "",
  specialization: "",
  department: "Cardiology",
  experience: 0,
  consultationFee: 500,
  status: "Available",
  availability: "Monday - Friday",
};

export default function DoctorForm({
  initialDoctor,
  mode,
  onClose,
  onSubmit,
}: DoctorFormProps) {
  const [form, setForm] = useState<DoctorFormData>(() => {
    if (!initialDoctor) return emptyForm;

    return {
      name: initialDoctor.name,
      email: initialDoctor.email,
      phone: initialDoctor.phone,
      specialization: initialDoctor.specialization,
      department: initialDoctor.department,
      experience: initialDoctor.experience,
      consultationFee: initialDoctor.consultationFee,
      status: initialDoctor.status,
      availability: initialDoctor.availability,
    };
  });

  const readOnly = mode === "view";

  const updateField = (field: keyof DoctorFormData, value: string | number) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (readOnly) return;

    onSubmit(form);
  };

  const inputClass =
    "mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-500";

  const labelClass = "text-sm font-semibold text-slate-700";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <UserRound size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {mode === "add"
                  ? "Register New Doctor"
                  : mode === "edit"
                    ? "Edit Doctor Details"
                    : "Doctor Profile"}
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                {readOnly
                  ? "Review doctor information"
                  : "Enter the doctor's professional information"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">
              Personal Information
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              <label className={labelClass}>
                Full Name *
                <input
                  required
                  disabled={readOnly}
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Dr. John Smith"
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Email Address *
                <input
                  type="email"
                  required
                  disabled={readOnly}
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="doctor@hospital.com"
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Phone Number *
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  maxLength={10}
                  disabled={readOnly}
                  value={form.phone}
                  onChange={(event) =>
                    updateField("phone", event.target.value.replace(/\D/g, ""))
                  }
                  placeholder="10-digit mobile number"
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Specialization *
                <input
                  required
                  disabled={readOnly}
                  value={form.specialization}
                  onChange={(event) =>
                    updateField("specialization", event.target.value)
                  }
                  placeholder="e.g. Interventional Cardiologist"
                  className={inputClass}
                />
              </label>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">
              Professional Information
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              <label className={labelClass}>
                Department *
                <select
                  required
                  disabled={readOnly}
                  value={form.department}
                  onChange={(event) =>
                    updateField("department", event.target.value)
                  }
                  className={inputClass}
                >
                  {departments.map((department) => (
                    <option key={department} value={department}>
                      {department}
                    </option>
                  ))}
                </select>
              </label>

              <label className={labelClass}>
                Experience (Years) *
                <input
                  type="number"
                  min="0"
                  max="60"
                  required
                  disabled={readOnly}
                  value={form.experience}
                  onChange={(event) =>
                    updateField("experience", Number(event.target.value))
                  }
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Consultation Fee (₹) *
                <input
                  type="number"
                  min="0"
                  required
                  disabled={readOnly}
                  value={form.consultationFee}
                  onChange={(event) =>
                    updateField("consultationFee", Number(event.target.value))
                  }
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Availability *
                <select
                  disabled={readOnly}
                  value={form.availability}
                  onChange={(event) =>
                    updateField("availability", event.target.value)
                  }
                  className={inputClass}
                >
                  <option>Monday - Friday</option>
                  <option>Monday - Saturday</option>
                  <option>Weekends</option>
                  <option>Daily</option>
                  <option>On Call</option>
                </select>
              </label>

              <label className={`${labelClass} md:col-span-2`}>
                Account Status
                <select
                  disabled={readOnly}
                  value={form.status}
                  onChange={(event) =>
                    updateField(
                      "status",
                      event.target.value as DoctorFormData["status"],
                    )
                  }
                  className={inputClass}
                >
                  <option value="Available">Available</option>
                  <option value="Unavailable">Unavailable</option>
                </select>
              </label>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              {readOnly ? "Close" : "Cancel"}
            </button>

            {!readOnly && (
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Save size={17} />
                {mode === "add" ? "Register Doctor" : "Save Changes"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
