import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import PropertyForm from "@/components/PropertyForm";

export const dynamic = "force-dynamic";

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = await prisma.property.findUnique({ where: { id } });
  if (!property) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Edit Property</h1>
      <PropertyForm
        propertyId={property.id}
        initialData={{
          title: property.title,
          description: property.description,
          location: property.location,
          pricePerNight: property.pricePerNight,
          bedrooms: property.bedrooms,
          bathrooms: property.bathrooms,
          maxGuests: property.maxGuests,
          images: property.images,
          amenities: property.amenities,
          airbnbUrl: property.airbnbUrl,
          featured: property.featured,
        }}
      />
    </div>
  );
}
