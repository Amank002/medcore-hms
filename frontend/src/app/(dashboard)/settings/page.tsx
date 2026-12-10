"use client";

import { useState } from "react";
import { Settings, User, Bell, Shield, Palette, Save } from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your hospital system preferences and account settings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <aside className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`mb-1 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  activeTab === tab.id
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                    : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </aside>

        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-3">
          <h2 className="mb-6 text-lg font-semibold capitalize text-slate-900 dark:text-white">
            {activeTab} Settings
          </h2>

          {activeTab === "general" && (
            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Hospital Name
                </label>
                <input
                  defaultValue="MedCore Hospital"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Hospital Email
                </label>
                <input
                  type="email"
                  defaultValue="admin@medcore.com"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Hospital Phone
                </label>
                <input
                  defaultValue="+91 9876543210"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <p className="text-sm text-slate-500">
              Profile management settings will be available here.
            </p>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-4 text-sm">
              {[
                "Appointment reminders",
                "Patient updates",
                "Billing alerts",
                "System notifications",
              ].map((item) => (
                <label key={item} className="flex items-center justify-between">
                  {item}
                  <input
                    type="checkbox"
                    defaultChecked
                    className="size-4 accent-blue-600"
                  />
                </label>
              ))}
            </div>
          )}

          {activeTab === "security" && (
            <p className="text-sm text-slate-500">
              Password and account security settings will be available here.
            </p>
          )}

          {activeTab === "appearance" && (
            <p className="text-sm text-slate-500">
              Appearance and theme preferences will be available here.
            </p>
          )}

          <div className="mt-8 border-t border-slate-200 pt-5 dark:border-slate-700">
            <button
              onClick={() => alert("Settings saved locally for this demo.")}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
