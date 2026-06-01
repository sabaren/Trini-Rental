import Image from "next/image";
import Link from "next/link";

interface Property {
  id: string;
  title: string;
  location: string;
  pricePerNight: number;
  bedrooms: number;
  maxGuests: number;
  images: string[];
}

export default function PropertyCard({ property }: { property: Property }) {
  const image = property.images[0] ?? "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800";

  return (
    <Link
      href={`/listings/${property.id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
    >
      <div className="relative h-52 w-full overflow-hidden bg-gray-100">
        <Image
          src={image}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-base leading-snug line-clamp-2 group-hover:text-orange-500 transition-colors">
          {property.title}
        </h3>
        <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
          <svg className="w-4 h-4 text-orange-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {property.location}
        </p>
        <div className="flex items-center gap-3 mt-3 text-sm text-gray-500">
          <span>{property.bedrooms} bed{property.bedrooms !== 1 ? "s" : ""}</span>
          <span>&middot;</span>
          <span>{property.maxGuests} guests</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <span className="text-gray-900 font-bold">TTD {property.pricePerNight.toLocaleString()}</span>
            <span className="text-gray-400 text-sm"> / night</span>
          </div>
          <span className="text-orange-500 text-sm font-medium">View &rarr;</span>
        </div>
      </div>
    </Link>
  );
}
