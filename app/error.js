"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Error({ reset }) {
  return (
    <main className="bg-orange-50 px-4 py-24">
      <div className="mx-auto max-w-md text-center">
        <p className="text-6xl">😕</p>
        <h1 className="font-display mt-4 text-3xl font-bold text-red-700">Something went wrong</h1>
        <p className="mt-2 text-gray-600">Please try again. If the problem continues, come back later.</p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button onClick={() => reset()} className="bg-red-600 hover:bg-red-700">
            Try Again
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}