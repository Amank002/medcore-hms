import { apiRequest } from "./api";

export interface Patient {
  id: string | number;
  name: string;
  email: string;
  phone: string;
  gender: string;
  age: number;
  bloodGroup: string;
  address?: string;
  status: string;
}

export interface PatientPayload {
  name: string;
  email: string;
  phone: string;
  gender: string;
  age: number;
  bloodGroup: string;
  address?: string;
}

export const patientService = {
  getAll: () => apiRequest<Patient[]>("/patients/"),

  getById: (id: string | number) => apiRequest<Patient>(`/patients/${id}/`),

  create: (payload: PatientPayload) =>
    apiRequest<Patient>("/patients/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  update: (id: string | number, payload: Partial<PatientPayload>) =>
    apiRequest<Patient>(`/patients/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  delete: (id: string | number) =>
    apiRequest<void>(`/patients/${id}/`, {
      method: "DELETE",
    }),
};
