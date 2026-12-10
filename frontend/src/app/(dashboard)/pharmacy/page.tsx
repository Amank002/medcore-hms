import ManagementPage from "@/components/shared/management-page";

export default function PharmacyPage() {
  return (
    <ManagementPage
      title="Pharmacy"
      eyebrow="Inventory Management"
      description="Monitor medicine inventory, stock availability and pharmacy operations."
      addLabel="Add Medicine"
      primaryColumn="Medicine"
      columns={[
        "Medicine",
        "Category",
        "Stock",
        "Unit Price",
        "Expiry Date",
        "Status",
      ]}
      initialRows={[
        {
          Medicine: "Paracetamol 500mg",
          Category: "Tablet",
          Stock: "500 Units",
          "Unit Price": "₹2.50",
          "Expiry Date": "Dec 2027",
          Status: "In Stock",
        },
        {
          Medicine: "Amoxicillin 250mg",
          Category: "Antibiotic",
          Stock: "120 Units",
          "Unit Price": "₹8.00",
          "Expiry Date": "Aug 2027",
          Status: "In Stock",
        },
        {
          Medicine: "Vitamin C 500mg",
          Category: "Supplement",
          Stock: "15 Units",
          "Unit Price": "₹5.00",
          "Expiry Date": "Mar 2027",
          Status: "Low Stock",
        },
        {
          Medicine: "Cetirizine 10mg",
          Category: "Tablet",
          Stock: "250 Units",
          "Unit Price": "₹3.00",
          "Expiry Date": "Nov 2027",
          Status: "In Stock",
        },
      ]}
    />
  );
}
