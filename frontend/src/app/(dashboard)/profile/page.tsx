"use client";

import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Shield,
  Pencil,
  Save,
  X,
  Loader2,
  CheckCircle2,
} from "lucide-react";

import { useAuthStore } from "@/store";
import { authService } from "@/services/auth.service";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const accessToken = useAuthStore((state) => state.accessToken);
  const setUser = useAuthStore((state) => state.setUser);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const roleLabels: Record<string, string> = {
    admin: "Hospital Administrator",
    doctor: "Doctor",
    receptionist: "Receptionist",
    staff: "Hospital Staff",
  };

  const initials = (user?.name || "User")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  const handleCancel = () => {
    setName(user?.name || "");
    setEmail(user?.email || "");
    setEditing(false);
    setError("");
    setMessage("");
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setMessage("");

    if (!name.trim() || !email.trim()) {
      setError("Name and email are required.");
      return;
    }

    if (!accessToken) {
      setError("Your session has expired. Please sign in again.");
      return;
    }

    setSaving(true);

    try {
      const updatedUser = await authService.updateProfile(
        {
          name: name.trim(),
          email: email.trim(),
        },
        accessToken,
      );

      // Update Zustand so the topbar also displays the new details.
      setUser(updatedUser);

      setName(updatedUser.name);
      setEmail(updatedUser.email);
      setEditing(false);
      setMessage("Your profile has been updated successfully.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update your profile.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-sm text-slate-500">
          User information is unavailable. Please sign in again.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your personal information and account details.
          </p>
        </div>

        {!editing && (
          <button
            onClick={() => {
              setMessage("");
              setError("");
              setEditing(true);
            }}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Pencil size={16} />
            Edit Profile
          </button>
        )}
      </div>

      {/* NOTIFICATIONS */}
      {message && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          <CheckCircle2 size={18} />
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* PROFILE CARD */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="h-32 bg-linear-to-r from-blue-700 to-cyan-500" />

        <div className="px-6 pb-8">
          <div className="-mt-12 flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-blue-100 text-2xl font-bold text-blue-800">
            {initials || "U"}
          </div>

          <div className="mt-4">
            <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>

            <p className="mt-1 text-sm text-slate-500">
              {roleLabels[user.role] || user.role}
            </p>
          </div>

          <form onSubmit={handleSave} className="mt-8">
            <div className="grid gap-6 md:grid-cols-2">
              {/* FULL NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={!editing || saving}
                    required
                    maxLength={150}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-80"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={!editing || saving}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-80"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              {/* ROLE */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Account Role
                </label>

                <div className="relative">
                  <Shield
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    value={roleLabels[user.role] || user.role}
                    disabled
                    className="w-full rounded-xl border border-slate-200 bg-slate-100 py-3 pl-10 pr-4 text-sm text-slate-500"
                  />
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Your account role cannot be changed here.
                </p>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            {editing && (
              <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  <X size={16} />
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
