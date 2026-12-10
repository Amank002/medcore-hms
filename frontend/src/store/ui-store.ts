"use client";

import { create } from "zustand";

interface UIState {
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;

  toggleSidebar: () => void;
  toggleSidebarCollapse: () => void;
  setSidebarOpen: (value: boolean) => void;
  setMobileMenuOpen: (value: boolean) => void;
  closeMobileMenu: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  sidebarCollapsed: false,
  mobileMenuOpen: false,

  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),

  toggleSidebarCollapse: () =>
    set((state) => ({
      sidebarCollapsed: !state.sidebarCollapsed,
    })),

  setSidebarOpen: (value) => set({ sidebarOpen: value }),

  setMobileMenuOpen: (value) => set({ mobileMenuOpen: value }),

  closeMobileMenu: () => set({ mobileMenuOpen: false }),
}));
