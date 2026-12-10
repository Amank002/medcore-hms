import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MedCore HMS | Hospital Management System",
    template: "%s | MedCore HMS",
  },

  description:
    "MedCore HMS is a modern hospital management system for managing patients, doctors, appointments, departments, prescriptions, laboratory operations, pharmacy, billing, and medical records.",

  applicationName: "MedCore HMS",

  keywords: [
    "MedCore HMS",
    "Hospital Management System",
    "Healthcare Management",
    "Patient Management",
    "Doctor Management",
    "Appointment Management",
    "Medical Records",
  ],

  authors: [
    {
      name: "MedCore HMS",
    },
  ],

  robots: {
    index: false,
    follow: false,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
  colorScheme: "light dark",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
