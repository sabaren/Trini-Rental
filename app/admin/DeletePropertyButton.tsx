"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeletePropertyButton({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm("Delete this property? This cannot be undone.")) return;
    setLoading(true);
    await fetch(`/api/properties/${id}`, { method: "DELETE" });
    setLoading(false);
    router.refresh();
  }

  return (
    <button onClick={handleDelete} disabled={loading}
      className="text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50">
      {loading ? "…" : "Delete"}
    </button>
  );
}
