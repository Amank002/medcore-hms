import { apiRequest } from "./api";

export interface Doctor {
  id: string | number;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  department: string;
  experience: number;
  status: string;
}

export interface DoctorPayload {
  name: string;
  email: string;
  phone: string;
  specialization: string;
  department: string;
  experience: number;
}

export const doctorService = {
  getAll: () => apiRequest<Doctor[]>("/doctors/"),

  getById: (id: string | number) => apiRequest<Doctor>(`/doctors/${id}/`),

  create: (payload: DoctorPayload) =>
    apiRequest<Doctor>("/doctors/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  update: (id: string | number, payload: Partial<DoctorPayload>) =>
    apiRequest<Doctor>(`/doctors/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  delete: (id: string | number) =>
    apiRequest<void>(`/doctors/${id}/`, {
      method: "DELETE",
    }),
};
