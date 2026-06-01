import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-orange-500 text-2xl">🌴</span>
              <span className="font-bold text-xl text-white">TriniRental</span>
            </div>
            <p className="text-sm leading-relaxed">
              Discover beautiful vacation properties across Trinidad. Your perfect Caribbean getaway is just a click away.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-orange-400 transition-colors">Home</Link></li>
              <li><Link href="/listings" className="hover:text-orange-400 transition-colors">All Properties</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Popular Locations</h3>
            <ul className="space-y-2 text-sm">
              <li>Maracas Bay</li>
              <li>Port of Spain</li>
              <li>Maraval</li>
              <li>Las Cuevas</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} TriniRental. All rights reserved. Bookings handled via Airbnb.</p>
        </div>
      </div>
    </footer>
  );
}
