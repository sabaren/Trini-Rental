import PropertyForm from "@/components/PropertyForm";

export const metadata = { title: "Add Property — Admin" };

export default function NewPropertyPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Add New Property</h1>
      <PropertyForm />
    </div>
  );
}
