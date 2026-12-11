import Link from "next/link";
import { Button } from "@/components/ui/button";
import MenuCard from "@/components/MenuCard";
import { getMenuItems } from "@/lib/api";

export default async function Home() {
  const items = await getMenuItems();
  const featured = items.slice(0, 6);

  return (
    <main className="min-h-screen bg-orange-50">
      {/* Banner */}
      <section className="mx-auto max-w-6xl px-4 py-20 text-center">
        <h1 className="text-4xl font-extrabold text-red-700 md:text-6xl">
          Hot & Fresh Pizza Delivered to Your Door
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-gray-600">
          Discover local pizza shops, browse their menus and order your favorite pizza in minutes.
        </p>
        <Button asChild size="lg" className="mt-8 bg-red-600 hover:bg-red-700">
          <Link href="/menu">Explore Pizza Menu</Link>
        </Button>
      </section>

      {/* Featured Items */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="mb-8 text-3xl font-bold text-red-700">Featured Menu Items</h2>

        {featured.length === 0 ? (
          <p className="text-gray-500">No menu items available yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <MenuCard key={item._id} item={item} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}