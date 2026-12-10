import ManagementPage from "@/components/shared/management-page";

export default function DepartmentsPage() {
  return (
    <ManagementPage
      title="Departments"
      eyebrow="Hospital Management"
      description="Manage hospital departments, specialists and department operations."
      addLabel="Add Department"
      primaryColumn="Department"
      columns={[
        "Department",
        "Head of Department",
        "Doctors",
        "Patients",
        "Status",
      ]}
      initialRows={[
        {
          Department: "Cardiology",
          "Head of Department": "Dr. Amit Verma",
          Doctors: "8",
          Patients: "42",
          Status: "Active",
        },
        {
          Department: "Neurology",
          "Head of Department": "Dr. Neha Rao",
          Doctors: "6",
          Patients: "35",
          Status: "Active",
        },
        {
          Department: "Orthopedics",
          "Head of Department": "Dr. Raj Mehta",
          Doctors: "7",
          Patients: "28",
          Status: "Active",
        },
        {
          Department: "Dermatology",
          "Head of Department": "Dr. Anjali Das",
          Doctors: "5",
          Patients: "23",
          Status: "Active",
        },
        {
          Department: "Pediatrics",
          "Head of Department": "Dr. Karan Shah",
          Doctors: "6",
          Patients: "31",
          Status: "Active",
        },
      ]}
    />
  );
}
