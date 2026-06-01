import { prisma } from "@/lib/prisma";
import PropertyCard from "@/components/PropertyCard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "All Properties — TriniRental",
  description: "Browse all vacation rental properties in Trinidad.",
};

async function getProperties(bedrooms?: number) {
  return prisma.property.findMany({
    where: bedrooms ? { bedrooms: { gte: bedrooms } } : undefined,
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });
}

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<{ bedrooms?: string }>;
}) {
  const params = await searchParams;
  const bedroomsFilter = params.bedrooms ? parseInt(params.bedrooms) : undefined;
  const properties = await getProperties(bedroomsFilter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">All Properties</h1>
        <p className="text-gray-500 mt-2">
          {properties.length} vacation rental{properties.length !== 1 ? "s" : ""} in Trinidad
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <span className="text-sm font-medium text-gray-600 self-center">Filter by bedrooms:</span>
        {[
          { label: "All", value: "" },
          { label: "1+", value: "1" },
          { label: "2+", value: "2" },
          { label: "3+", value: "3" },
        ].map(({ label, value }) => {
          const isActive = (params.bedrooms ?? "") === value;
          return (
            <a
              key={label}
              href={value ? `/listings?bedrooms=${value}` : "/listings"}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                isActive
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-orange-400"
              }`}
            >
              {label}
            </a>
          );
        })}
      </div>

      {properties.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <div className="text-5xl mb-4">🏠</div>
          <p className="text-lg font-medium text-gray-600">No properties found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}
