import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { DeletePropertyButton } from "./DeletePropertyButton";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const properties = await prisma.property.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Properties</h1>
          <p className="text-gray-500 text-sm mt-1">{properties.length} total</p>
        </div>
        <Link href="/admin/listings/new"
          className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors">
          + Add Property
        </Link>
      </div>

      {properties.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <div className="text-4xl mb-3">🏠</div>
          <p className="text-gray-600 font-medium">No properties yet</p>
          <Link href="/admin/listings/new" className="text-orange-500 text-sm mt-2 inline-block hover:underline">
            Add your first property
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-3 font-medium text-gray-500">Property</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500 hidden md:table-cell">Location</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500 hidden sm:table-cell">Price/night</th>
                <th className="text-left px-6 py-3 font-medium text-gray-500 hidden sm:table-cell">Featured</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {properties.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900 max-w-xs truncate">{p.title}</td>
                  <td className="px-6 py-4 text-gray-500 hidden md:table-cell">{p.location}</td>
                  <td className="px-6 py-4 text-gray-500 hidden sm:table-cell">TTD {p.pricePerNight.toLocaleString()}</td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    {p.featured ? (
                      <span className="bg-orange-100 text-orange-600 text-xs font-medium px-2 py-0.5 rounded-full">Yes</span>
                    ) : (
                      <span className="bg-gray-100 text-gray-500 text-xs font-medium px-2 py-0.5 rounded-full">No</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 justify-end">
                      <Link href={`/admin/listings/${p.id}/edit`} className="text-gray-500 hover:text-orange-500 transition-colors">
                        Edit
                      </Link>
                      <DeletePropertyButton id={p.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
