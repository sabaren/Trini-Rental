import Link from "next/link";
import { prisma } from "@/lib/prisma";
import PropertyCard from "@/components/PropertyCard";

export const dynamic = "force-dynamic";

async function getFeaturedProperties() {
  return prisma.property.findMany({
    where: { featured: true },
    orderBy: { createdAt: "desc" },
  });
}

export default async function Home() {
  const featured = await getFeaturedProperties();

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-teal-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-orange-500 font-semibold tracking-wide uppercase text-sm mb-4">
            Trinidad &amp; Tobago
          </p>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Find Your Perfect
            <span className="text-orange-500"> Caribbean</span> Escape
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover handpicked vacation rentals across Trinidad &mdash; from beachfront villas to hillside retreats. Browse and book directly through Airbnb.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/listings"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg shadow-md"
            >
              Browse All Properties
            </Link>
            <a
              href="#featured"
              className="bg-white hover:bg-gray-50 text-gray-900 font-semibold px-8 py-4 rounded-xl transition-colors text-lg border border-gray-200 shadow-sm"
            >
              See Featured
            </a>
          </div>
        </div>
        <div className="max-w-3xl mx-auto mt-16 grid grid-cols-3 gap-8 text-center">
          {[
            { value: "10+", label: "Properties" },
            { value: "5★", label: "Avg. Rating" },
            { value: "100%", label: "Verified" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="text-3xl font-bold text-gray-900">{value}</div>
              <div className="text-gray-500 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Stay With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🏝️",
                title: "Prime Locations",
                description: "All properties are carefully selected for their prime locations across Trinidad's most beautiful spots.",
              },
              {
                icon: "✅",
                title: "Fully Verified",
                description: "Every listing is personally verified and consistently maintained to meet high standards.",
              },
              {
                icon: "🔒",
                title: "Safe Booking via Airbnb",
                description: "Book with confidence through Airbnb's secure platform with buyer protection and 24/7 support.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-orange-50 transition-colors">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section id="featured" className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Featured Properties</h2>
                <p className="text-gray-500 mt-1">Our most popular vacation rentals</p>
              </div>
              <Link href="/listings" className="text-orange-500 hover:text-orange-600 font-medium hidden sm:block">
                View all &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 px-4 bg-orange-500">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to plan your Trinidad getaway?</h2>
          <p className="text-orange-100 text-lg mb-8">Browse all our available properties and book securely through Airbnb.</p>
          <Link
            href="/listings"
            className="bg-white text-orange-500 hover:bg-orange-50 font-semibold px-8 py-4 rounded-xl transition-colors text-lg inline-block shadow-md"
          >
            Explore All Properties
          </Link>
        </div>
      </section>
    </>
  );
}
