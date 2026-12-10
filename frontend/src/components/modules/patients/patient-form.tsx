"use client";

import { useState, type FormEvent } from "react";
import {
  UserRound,
  Phone,
  HeartPulse,
  ShieldCheck,
  Save,
  RotateCcw,
  UserPlus,
} from "lucide-react";

export interface PatientFormData {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  department: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelation: string;
  allergies: string;
  medicalHistory: string;
}

interface PatientFormProps {
  onSubmit?: (data: PatientFormData) => void;
  onCancel?: () => void;
}

const initialFormData: PatientFormData = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  gender: "",
  bloodGroup: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
  department: "",
  emergencyName: "",
  emergencyPhone: "",
  emergencyRelation: "",
  allergies: "",
  medicalHistory: "",
};

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

export default function PatientForm({ onSubmit, onCancel }: PatientFormProps) {
  const [formData, setFormData] = useState<PatientFormData>(initialFormData);

  const [error, setError] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setError("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setError("Please enter the patient's full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.emergencyPhone)) {
      setError("Please enter a valid emergency contact number.");
      return;
    }

    setIsSubmitting(true);

    try {
      onSubmit?.(formData);
      setFormData(initialFormData);
    } catch {
      setError("Unable to save patient details. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-blue-700">
            <UserPlus size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">
              Patient Management
            </span>
          </div>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Register New Patient
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Enter the patient&apos;s details to create a new medical record.
          </p>
        </div>

        <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
          New Registration
        </span>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* PERSONAL INFORMATION */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
          <div className="rounded-lg bg-blue-50 p-2.5 text-blue-700">
            <UserRound size={20} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">Personal Information</h3>
            <p className="mt-1 text-xs text-slate-500">
              Basic details of the patient
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className={labelClass}>
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter first name"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Enter last name"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>
              Date of Birth <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              max={new Date().toISOString().split("T")[0]}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>
              Gender <span className="text-red-500">*</span>
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Blood Group</label>
            <select
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select blood group</option>
              {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                (group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ),
              )}
            </select>
          </div>

          <div>
            <label className={labelClass}>
              Department <span className="text-red-500">*</span>
            </label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Select department</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
              <option value="Orthopedics">Orthopedics</option>
              <option value="Dermatology">Dermatology</option>
              <option value="General Medicine">General Medicine</option>
              <option value="Pediatrics">Pediatrics</option>
              <option value="Gynecology">Gynecology</option>
              <option value="Ophthalmology">Ophthalmology</option>
            </select>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
          <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-700">
            <Phone size={20} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">Contact Information</h3>
            <p className="mt-1 text-xs text-slate-500">
              Phone, email and residential address
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">
          <div>
            <label className={labelClass}>
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              maxLength={10}
              inputMode="numeric"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="patient@example.com"
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>Residential Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows={3}
              placeholder="Enter complete residential address"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>City</label>
            <input
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter city"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>State</label>
            <input
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="Enter state"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Postal Code</label>
            <input
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              placeholder="6-digit PIN code"
              maxLength={6}
              inputMode="numeric"
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* EMERGENCY CONTACT */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
          <div className="rounded-lg bg-amber-50 p-2.5 text-amber-700">
            <ShieldCheck size={20} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">Emergency Contact</h3>
            <p className="mt-1 text-xs text-slate-500">
              Contact information in case of emergency
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-3">
          <div>
            <label className={labelClass}>
              Contact Person <span className="text-red-500">*</span>
            </label>
            <input
              name="emergencyName"
              value={formData.emergencyName}
              onChange={handleChange}
              placeholder="Full name"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>
              Emergency Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="emergencyPhone"
              value={formData.emergencyPhone}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              maxLength={10}
              inputMode="numeric"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>
              Relationship <span className="text-red-500">*</span>
            </label>
            <select
              name="emergencyRelation"
              value={formData.emergencyRelation}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Select relationship</option>
              <option value="Father">Father</option>
              <option value="Mother">Mother</option>
              <option value="Spouse">Spouse</option>
              <option value="Brother">Brother</option>
              <option value="Sister">Sister</option>
              <option value="Son">Son</option>
              <option value="Daughter">Daughter</option>
              <option value="Guardian">Guardian</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </section>

      {/* MEDICAL INFORMATION */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
          <div className="rounded-lg bg-purple-50 p-2.5 text-purple-700">
            <HeartPulse size={20} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">Medical Information</h3>
            <p className="mt-1 text-xs text-slate-500">
              Relevant medical history and allergies
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">
          <div>
            <label className={labelClass}>Known Allergies</label>
            <textarea
              name="allergies"
              value={formData.allergies}
              onChange={handleChange}
              rows={4}
              placeholder="List known allergies or write None"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Previous Medical History</label>
            <textarea
              name="medicalHistory"
              value={formData.medicalHistory}
              onChange={handleChange}
              rows={4}
              placeholder="Enter previous medical conditions, surgeries or treatments"
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* FORM ACTIONS */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs text-slate-500">
          Fields marked <span className="text-red-500">*</span> are required.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            <RotateCcw size={16} />
            Reset
          </button>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={17} />
            {isSubmitting ? "Saving..." : "Register Patient"}
          </button>
        </div>
      </div>
    </form>
  );
}
