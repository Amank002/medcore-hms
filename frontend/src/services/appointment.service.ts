import { apiRequest } from "./api";

export interface Appointment {
  id: string | number;
  patient: string;
  doctor: string;
  department: string;
  date: string;
  time: string;
  status: string;
  reason?: string;
}

export interface AppointmentPayload {
  patient: string;
  doctor: string;
  department: string;
  date: string;
  time: string;
  reason?: string;
}

export const appointmentService = {
  getAll: () => apiRequest<Appointment[]>("/appointments/"),

  getById: (id: string | number) =>
    apiRequest<Appointment>(`/appointments/${id}/`),

  create: (payload: AppointmentPayload) =>
    apiRequest<Appointment>("/appointments/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  update: (id: string | number, payload: Partial<AppointmentPayload>) =>
    apiRequest<Appointment>(`/appointments/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  delete: (id: string | number) =>
    apiRequest<void>(`/appointments/${id}/`, {
      method: "DELETE",
    }),
};
