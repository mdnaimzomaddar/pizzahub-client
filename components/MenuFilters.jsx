"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export const categories = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

export default function MenuFilters({ initial }) {
  const router = useRouter();
  const [search, setSearch] = useState(initial.search || "");
  const [category, setCategory] = useState(initial.category || "");
  const [location, setLocation] = useState(initial.location || "");
  const [sort, setSort] = useState(initial.sort || "");

  function applyFilters(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (location) params.set("location", location);
    if (sort) params.set("sort", sort);
    router.push(`/menu?${params.toString()}`);
  }

  function clearFilters() {
    setSearch("");
    setCategory("");
    setLocation("");
    setSort("");
    router.push("/menu");
  }

  const inputStyle =
    "h-10 w-full rounded-md border border-gray-300 bg-white px-3 text-sm outline-none focus:border-red-500";

  return (
    <form
      onSubmit={applyFilters}
      className="grid gap-3 rounded-xl border bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5"
    >
      <input
        type="text"
        placeholder="Search pizza..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={inputStyle}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className={inputStyle}
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Location (e.g. Dhaka)"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className={inputStyle}
      />

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className={inputStyle}
      >
        <option value="">Newest First</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
      </select>

      <div className="flex gap-2">
        <button
          type="submit"
          className="h-10 flex-1 rounded-md bg-red-600 text-sm font-medium text-white hover:bg-red-700"
        >
          Search
        </button>
        <button
          type="button"
          onClick={clearFilters}
          className="h-10 rounded-md border border-gray-300 px-3 text-sm hover:bg-gray-100"
        >
          Clear
        </button>
      </div>
    </form>
  );
}
