export type DoctorStatus = "Available" | "Unavailable";

export interface Doctor {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  department: string;
  experience: number;
  consultationFee: number;
  status: DoctorStatus;
  availability: string;
  joinedDate: string;
}

export type DoctorFormData = Omit<Doctor, "id" | "joinedDate">;
