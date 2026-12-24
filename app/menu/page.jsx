import { Suspense } from "react";
import MenuCard from "@/components/MenuCard";
import MenuFilters from "@/components/MenuFilters";
import { getMenuItems } from "@/lib/api";
import MenuBanner from "@/components/MenuBanner";

async function MenuList({ query }) {
  const items = await getMenuItems(query);

  if (items.length === 0) {
    return (
      <div className="rounded-xl border bg-white py-16 text-center dark:bg-gray-900">
        <p className="text-5xl">🍕</p>
        <p className="mt-3 text-lg font-semibold text-gray-700">No items found</p>
        <p className="text-sm text-gray-500">Try changing your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <MenuCard key={item._id} item={item} />
      ))}
    </div>
  );
}

function LoadingGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div key={n} className="h-80 animate-pulse rounded-xl bg-orange-100" />
      ))}
    </div>
  );
}

export default async function MenuPage({ searchParams }) {
  const params = await searchParams;

  const query = new URLSearchParams();
  if (params.search) query.set("search", params.search);
  if (params.category) query.set("category", params.category);
  if (params.location) query.set("location", params.location);
  if (params.sort) query.set("sort", params.sort);
  const queryString = query.toString() ? `?${query.toString()}` : "";

  return (
    <main className="bg-orange-50 dark:bg-gray-950">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <MenuBanner />

        <div className="mt-8">
          <MenuFilters initial={params} />
        </div>
        <div className="mt-8">
          <Suspense key={queryString} fallback={<LoadingGrid />}>
            <MenuList query={queryString} />
          </Suspense>
        </div>
      </div>
    </main>
  );
}