import ManagementPage from "@/components/shared/management-page";

export default function AppointmentsPage() {
  return (
    <ManagementPage
      title="Appointments"
      eyebrow="Hospital Management"
      description="Schedule, monitor and manage patient appointments."
      addLabel="Add Appointment"
      primaryColumn="Patient"
      columns={["Patient", "Doctor", "Department", "Date", "Time", "Status"]}
      initialRows={[
        {
          Patient: "Rahul Sharma",
          Doctor: "Dr. Amit Verma",
          Department: "Cardiology",
          Date: "08 Dec 2026",
          Time: "09:30 AM",
          Status: "Scheduled",
        },
        {
          Patient: "Priya Singh",
          Doctor: "Dr. Neha Rao",
          Department: "Neurology",
          Date: "08 Dec 2026",
          Time: "10:30 AM",
          Status: "Completed",
        },
        {
          Patient: "Arjun Kumar",
          Doctor: "Dr. Raj Mehta",
          Department: "Orthopedics",
          Date: "09 Dec 2026",
          Time: "11:00 AM",
          Status: "Pending",
        },
        {
          Patient: "Sneha Patel",
          Doctor: "Dr. Anjali Das",
          Department: "Dermatology",
          Date: "09 Dec 2026",
          Time: "12:00 PM",
          Status: "Scheduled",
        },
      ]}
    />
  );
}
