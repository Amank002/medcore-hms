import ManagementPage from "@/components/shared/management-page";

export default function AnalyticsPage() {
  return (
    <ManagementPage
      title="Analytics"
      eyebrow="Hospital Insights"
      description="Monitor hospital performance, operational metrics and revenue."
      addLabel="Add Metric"
      primaryColumn="Metric"
      columns={["Metric", "Value", "Trend"]}
      initialRows={[
        { Metric: "Total Patients", Value: "2,840", Trend: "+12.5%" },
        { Metric: "Appointments", Value: "1,280", Trend: "+8.2%" },
        { Metric: "Active Doctors", Value: "48", Trend: "+4.3%" },
        { Metric: "Hospital Revenue", Value: "₹8,42,500", Trend: "+10.8%" },
        { Metric: "Bed Occupancy", Value: "76%", Trend: "+5.2%" },
        { Metric: "Patient Satisfaction", Value: "94%", Trend: "+3.1%" },
      ]}
    />
  );
}
