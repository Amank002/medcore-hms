import ManagementPage from "@/components/shared/management-page";

export default function PrescriptionsPage() {
  return (
    <ManagementPage
      title="Prescriptions"
      eyebrow="Clinical Management"
      description="Review patient prescriptions, prescribed medicines and treatment records."
      addLabel="Add Prescription"
      primaryColumn="Prescription ID"
      columns={[
        "Prescription ID",
        "Patient",
        "Doctor",
        "Medicines",
        "Date",
        "Status",
      ]}
      initialRows={[
        {
          "Prescription ID": "RX-001",
          Patient: "Rahul Sharma",
          Doctor: "Dr. Amit Verma",
          Medicines: "3 Medicines",
          Date: "08 Dec 2026",
          Status: "Active",
        },
        {
          "Prescription ID": "RX-002",
          Patient: "Priya Singh",
          Doctor: "Dr. Neha Rao",
          Medicines: "2 Medicines",
          Date: "08 Dec 2026",
          Status: "Active",
        },
        {
          "Prescription ID": "RX-003",
          Patient: "Arjun Kumar",
          Doctor: "Dr. Raj Mehta",
          Medicines: "4 Medicines",
          Date: "07 Dec 2026",
          Status: "Completed",
        },
        {
          "Prescription ID": "RX-004",
          Patient: "Sneha Patel",
          Doctor: "Dr. Anjali Das",
          Medicines: "2 Medicines",
          Date: "07 Dec 2026",
          Status: "Active",
        },
      ]}
    />
  );
}
