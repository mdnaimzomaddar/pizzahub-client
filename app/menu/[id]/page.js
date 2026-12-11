import { Suspense } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import OrderForm from "@/components/OrderForm";
import ImageGallery from "@/components/ImageGallery";
import { getMenuItem } from "@/lib/api";

async function ItemDetails({ params }) {
  const { id } = await params;
  const item = await getMenuItem(id);

  if (item === null) {
    return (
      <div className="rounded-xl border bg-white py-16 text-center">
        <p className="text-5xl">😕</p>
        <p className="mt-3 text-lg font-semibold text-gray-700">Item not found</p>
        <p className="mb-4 text-sm text-gray-500">
          This item does not exist or is no longer available.
        </p>
        <Link href="/menu" className={cn(buttonVariants(), "bg-red-600 text-white hover:bg-red-700")}>
          Back to Menu
        </Link>
      </div>
    );
  }

  if (item === undefined) {
    return (
      <p className="rounded-xl border bg-white py-16 text-center text-red-600">
        Could not load the item. Please try again later.
      </p>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <ImageGallery images={item.images} name={item.itemName} />

      <div className="space-y-4">
        <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">{item.category}</Badge>
        <h1 className="text-3xl font-bold text-red-700">{item.itemName}</h1>
        <p className="text-2xl font-bold">${item.price}</p>
        <p className="text-gray-600">{item.description}</p>

        <div className="rounded-lg border bg-white p-4 text-sm">
          <p><span className="font-semibold">Location:</span> {item.location}</p>
          <p>
            <span className="font-semibold">Restaurant:</span> {item.vendorName || "Unknown"}
            {item.vendorPlan === "premium" && (
              <Badge className="ml-2 bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Premium</Badge>
            )}
          </p>
        </div>

        <OrderForm item={{ _id: item._id }} />
      </div>
    </div>
  );
}

export default function ItemDetailsPage({ params }) {
  return (
    <main className="bg-orange-50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Suspense fallback={<p className="animate-pulse text-gray-500">Loading item...</p>}>
          <ItemDetails params={params} />
        </Suspense>
      </div>
    </main>
  );
}