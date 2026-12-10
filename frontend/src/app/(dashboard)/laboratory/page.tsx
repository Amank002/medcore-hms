import ManagementPage from "@/components/shared/management-page";

export default function LaboratoryPage() {
  return (
    <ManagementPage
      title="Laboratory"
      eyebrow="Diagnostic Management"
      description="Manage laboratory investigations, test requests and diagnostic reports."
      addLabel="Add Lab Test"
      primaryColumn="Test ID"
      columns={[
        "Test ID",
        "Patient",
        "Test Name",
        "Requested Date",
        "Assigned To",
        "Status",
      ]}
      initialRows={[
        {
          "Test ID": "LAB-001",
          Patient: "Rahul Sharma",
          "Test Name": "Complete Blood Count",
          "Requested Date": "08 Dec 2026",
          "Assigned To": "Lab Technician 01",
          Status: "Completed",
        },
        {
          "Test ID": "LAB-002",
          Patient: "Priya Singh",
          "Test Name": "Blood Sugar",
          "Requested Date": "08 Dec 2026",
          "Assigned To": "Lab Technician 02",
          Status: "Processing",
        },
        {
          "Test ID": "LAB-003",
          Patient: "Arjun Kumar",
          "Test Name": "Lipid Profile",
          "Requested Date": "08 Dec 2026",
          "Assigned To": "Lab Technician 01",
          Status: "Pending",
        },
        {
          "Test ID": "LAB-004",
          Patient: "Sneha Patel",
          "Test Name": "Thyroid Function Test",
          "Requested Date": "07 Dec 2026",
          "Assigned To": "Lab Technician 03",
          Status: "Completed",
        },
      ]}
    />
  );
}
