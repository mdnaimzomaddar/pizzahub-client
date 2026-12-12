"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api-client";
import { useFavorites } from "@/components/FavoritesProvider";
import MenuCard from "@/components/MenuCard";

export default function FavoritesPage() {
  const { ids } = useFavorites();
  const [items, setItems] = useState(null);

  // ❤️ বদলালে তালিকা আবার আনে
  useEffect(() => {
    apiFetch("/api/favorites")
      .then(setItems)
      .catch((error) => toast.error(error.message));
  }, [ids]);

  if (!items) return <p className="animate-pulse text-gray-500">Loading favorites...</p>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-red-700">My Favorites</h1>

      {items.length === 0 ? (
        <div className="rounded-xl border bg-white py-16 text-center">
          <p className="text-5xl">💔</p>
          <p className="mt-3 font-semibold text-gray-700">No favorites yet</p>
          <p className="text-sm text-gray-500">Tap the heart on any pizza to save it here.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <MenuCard key={item._id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}