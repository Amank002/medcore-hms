export const APPOINTMENT_STATUS = [
  "Scheduled",
  "Confirmed",
  "Completed",
  "Cancelled",
  "Pending",
] as const;

export const PATIENT_STATUS = ["Active", "Inactive", "Discharged"] as const;

export const PAYMENT_STATUS = [
  "Paid",
  "Pending",
  "Overdue",
  "Refunded",
] as const;

export const GENDER_OPTIONS = ["Male", "Female", "Other"] as const;

export const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const;

export const DEPARTMENTS = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Dermatology",
  "General Medicine",
  "Gynecology",
  "Emergency",
] as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
} as const;

export const APP_CONFIG = {
  NAME: "MedCore HMS",
  DESCRIPTION: "Hospital Management System",
  VERSION: "1.0.0",
} as const;
