import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SignOutButton } from "./SignOutButton";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 px-4 sm:px-8 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/admin" className="font-bold text-gray-900 flex items-center gap-2">
            <span className="text-orange-500">🌴</span>
            TriniRental Admin
          </Link>
          <Link href="/admin/listings/new" className="text-sm text-gray-500 hover:text-orange-500 transition-colors hidden sm:block">
            + Add Property
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-900 hidden sm:block" target="_blank">
            View site ↗
          </Link>
          <SignOutButton />
        </div>
      </header>
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8">{children}</div>
    </div>
  );
}
