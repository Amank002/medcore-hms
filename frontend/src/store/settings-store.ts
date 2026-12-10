"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface MedCoreSettings {
  hospitalName: string;
  hospitalEmail: string;
  hospitalPhone: string;
  fullName: string;
  profileEmail: string;
  role: string;
  appointmentReminders: boolean;
  patientUpdates: boolean;
  billingAlerts: boolean;
  systemNotifications: boolean;
  twoFactorAuth: boolean;
  sessionTimeout: string;
  theme: string;
  language: string;
  dateFormat: string;
}

interface SettingsState {
  settings: MedCoreSettings;
  saveSettings: (settings: MedCoreSettings) => void;
  resetSettings: () => void;
}

export const defaultSettings: MedCoreSettings = {
  hospitalName: "MedCore Hospital",
  hospitalEmail: "admin@medcore.com",
  hospitalPhone: "+91 9876543210",
  fullName: "Administrator",
  profileEmail: "admin@medcore.com",
  role: "Administrator",
  appointmentReminders: true,
  patientUpdates: true,
  billingAlerts: true,
  systemNotifications: true,
  twoFactorAuth: false,
  sessionTimeout: "30",
  theme: "system",
  language: "English",
  dateFormat: "DD/MM/YYYY",
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      settings: defaultSettings,

      saveSettings: (settings) => {
        set({ settings });
      },

      resetSettings: () => {
        set({ settings: defaultSettings });
      },
    }),
    {
      name: "medcore-settings",
    },
  ),
);
