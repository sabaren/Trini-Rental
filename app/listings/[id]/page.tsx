import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import AirbnbButton from "@/components/AirbnbButton";

export const dynamic = "force-dynamic";

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = await prisma.property.findUnique({ where: { id } });

  if (!property) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/listings"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-500 text-sm mb-6 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-2xl overflow-hidden mb-8">
            {property.images.slice(0, 3).map((src, i) => (
              <div key={i} className={`relative bg-gray-100 ${i === 0 ? "sm:col-span-2 h-72" : "h-48"}`}>
                <Image
                  src={src}
                  alt={`${property.title} photo ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  unoptimized
                  priority={i === 0}
                />
              </div>
            ))}
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
          <p className="text-gray-500 flex items-center gap-1 mb-6">
            <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {property.location}
          </p>

          <div className="flex flex-wrap gap-6 py-5 border-y border-gray-100 mb-6">
            {[
              { label: "Bedrooms", value: property.bedrooms },
              { label: "Bathrooms", value: property.bathrooms },
              { label: "Max guests", value: property.maxGuests },
            ].map(({ label, value }) => (
              <div key={label}>
                <div className="text-2xl font-bold text-gray-900">{value}</div>
                <div className="text-gray-500 text-sm">{label}</div>
              </div>
            ))}
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">About this property</h2>
            <p className="text-gray-600 leading-relaxed">{property.description}</p>
          </div>

          {property.amenities.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2 text-gray-700 text-sm">
                    <span className="w-2 h-2 rounded-full bg-orange-400 shrink-0" />
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Booking card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
            <div className="mb-4">
              <span className="text-3xl font-bold text-gray-900">
                TTD {property.pricePerNight.toLocaleString()}
              </span>
              <span className="text-gray-500"> / night</span>
            </div>
            <div className="bg-orange-50 rounded-xl p-4 mb-6 text-sm text-orange-700">
              <strong>Bookings are handled via Airbnb.</strong> Click below to check availability and complete your reservation securely.
            </div>
            <AirbnbButton url={property.airbnbUrl} />
            <p className="text-xs text-gray-400 text-center mt-3">
              You will be redirected to Airbnb to complete your booking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
