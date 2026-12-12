"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api-client";

const FavoritesContext = createContext({ ids: [], isCustomer: false, toggle: async () => {} });

export function useFavorites() {
  return useContext(FavoritesContext);
}

export default function FavoritesProvider({ children }) {
  const { data: session } = authClient.useSession();
  const isCustomer = session?.user?.role === "customer";
  const [ids, setIds] = useState([]);

  useEffect(() => {
    if (!isCustomer) return;
    apiFetch("/api/favorites/ids")
      .then(setIds)
      .catch(() => {});
  }, [isCustomer]);

  async function toggle(itemId) {
    try {
      const res = await apiFetch(`/api/favorites/${itemId}/toggle`, { method: "POST" });
      setIds((prev) => (res.favorited ? [...prev, itemId] : prev.filter((id) => id !== itemId)));
      toast.success(res.favorited ? "Added to favorites" : "Removed from favorites");
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <FavoritesContext.Provider value={{ ids: isCustomer ? ids : [], isCustomer, toggle }}>
      {children}
    </FavoritesContext.Provider>
  );
}