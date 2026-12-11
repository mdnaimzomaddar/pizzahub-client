import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function MenuCard({ item }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-sm">
      <img
        src={item.images?.[0]}
        alt={item.itemName}
        className="h-48 w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs font-semibold text-orange-600">{item.category}</span>
        <h3 className="text-lg font-bold">{item.itemName}</h3>
        <p className="text-sm text-gray-500">📍 {item.location}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-bold text-red-600">${item.price}</span>
          <Button asChild className="bg-red-600 hover:bg-red-700">
            <Link href={`/menu/${item._id}`}>View Details</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}