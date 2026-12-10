import ManagementPage from "@/components/shared/management-page";

export default function MedicalRecordsPage() {
  return (
    <ManagementPage
      title="Medical Records"
      eyebrow="Patient Health Information"
      description="Manage patient medical histories, diagnoses and clinical records."
      addLabel="Add Medical Record"
      primaryColumn="Record ID"
      columns={[
        "Record ID",
        "Patient",
        "Doctor",
        "Diagnosis",
        "Visit Date",
        "Status",
      ]}
      initialRows={[
        {
          "Record ID": "MR-001",
          Patient: "Rahul Sharma",
          Doctor: "Dr. Amit Verma",
          Diagnosis: "General Consultation",
          "Visit Date": "08 Dec 2026",
          Status: "Completed",
        },
        {
          "Record ID": "MR-002",
          Patient: "Priya Singh",
          Doctor: "Dr. Neha Rao",
          Diagnosis: "Neurological Assessment",
          "Visit Date": "07 Dec 2026",
          Status: "Completed",
        },
        {
          "Record ID": "MR-003",
          Patient: "Arjun Kumar",
          Doctor: "Dr. Raj Mehta",
          Diagnosis: "Orthopedic Consultation",
          "Visit Date": "06 Dec 2026",
          Status: "Pending",
        },
        {
          "Record ID": "MR-004",
          Patient: "Sneha Patel",
          Doctor: "Dr. Anjali Das",
          Diagnosis: "Skin Consultation",
          "Visit Date": "05 Dec 2026",
          Status: "Completed",
        },
      ]}
    />
  );
}
