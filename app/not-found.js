import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className="bg-orange-50 px-4 py-24">
      <div className="mx-auto max-w-md text-center">
        <p className="text-7xl">🍕</p>
        <h1 className="font-display mt-4 text-5xl font-bold text-red-700">404</h1>
        <p className="mt-2 text-xl font-semibold text-gray-800">Oops! This slice is missing.</p>
        <p className="mt-2 text-gray-600">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className={cn(buttonVariants({ size: "lg" }), "mt-6 bg-red-600 text-white hover:bg-red-700")}
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}