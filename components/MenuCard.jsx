"use client";

import Link from "next/link";
import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";
import { Badge } from "@/components/ui/badge";
import { authClient } from "@/lib/auth-client";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useFavorites } from "@/components/FavoritesProvider";

export default function MenuCard({ item }) {
  const { data: session } = authClient.useSession();
  const detailsLink = session?.user ? `/menu/${item._id}` : "/login";
  const vendor = item.vendorName || "Restaurant";
  const { ids, isCustomer, toggle } = useFavorites();
  const isFav = ids.includes(item._id);

  return (
    <Link
      href={detailsLink}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Image + category pill */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={item.images?.[0]}
          alt={item.itemName}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
          {isCustomer && (
          <button
            type="button"
            aria-label="Toggle favorite"
            onClick={(e) => {
              e.preventDefault(); // কার্ডের লিংকে যেন না যায়
              e.stopPropagation();
              toggle(item._id);
            }}
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow transition hover:scale-110"
          >
            {isFav ? <FaHeart className="text-red-600" /> : <FaRegHeart className="text-gray-700" />}
          </button>
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-800">
          {item.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 dark:bg-gray-900">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display line-clamp-2 min-h-14 flex-1 text-xl font-bold text-gray-900">
            {item.itemName}
          </h3>
          <span className="shrink-0 text-lg font-bold text-red-700">
            ${Number(item.price).toFixed(2)}
          </span>
        </div>

        {/* Vendor */}
        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-red-700">
            {vendor.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm font-semibold text-gray-900">
              <span className="truncate">{vendor}</span>
              {item.vendorPlan === "premium" && (
                <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Premium</Badge>
              )}
            </p>
            <p className="flex items-center gap-1 text-xs text-gray-500">
              <FaMapMarkerAlt /> <span className="truncate">{item.location}</span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between border-t pt-4 text-red-700">
          <span className="font-semibold">View details</span>
          <FaArrowRight className="transition group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}