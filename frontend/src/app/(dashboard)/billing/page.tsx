import ManagementPage from "@/components/shared/management-page";

export default function BillingPage() {
  return (
    <ManagementPage
      title="Billing & Payments"
      eyebrow="Finance Management"
      description="Manage patient invoices, hospital charges and payment records."
      addLabel="Create Invoice"
      primaryColumn="Invoice"
      columns={[
        "Invoice",
        "Patient",
        "Date",
        "Amount",
        "Payment Method",
        "Status",
      ]}
      initialRows={[
        {
          Invoice: "INV-2026-001",
          Patient: "Rahul Sharma",
          Date: "08 Dec 2026",
          Amount: "₹5,500",
          "Payment Method": "UPI",
          Status: "Paid",
        },
        {
          Invoice: "INV-2026-002",
          Patient: "Priya Singh",
          Date: "08 Dec 2026",
          Amount: "₹8,200",
          "Payment Method": "Card",
          Status: "Pending",
        },
        {
          Invoice: "INV-2026-003",
          Patient: "Arjun Kumar",
          Date: "07 Dec 2026",
          Amount: "₹3,750",
          "Payment Method": "Cash",
          Status: "Paid",
        },
        {
          Invoice: "INV-2026-004",
          Patient: "Sneha Patel",
          Date: "07 Dec 2026",
          Amount: "₹6,900",
          "Payment Method": "UPI",
          Status: "Pending",
        },
      ]}
    />
  );
}
