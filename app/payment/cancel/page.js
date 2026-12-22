"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function PaymentCancelPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session?.user) router.replace("/login");
  }, [isPending, session, router]);

  return (
    <main className="bg-orange-50 px-4 py-20">
      <div className="mx-auto max-w-md rounded-xl border bg-white p-8 text-center shadow-sm">
        <p className="text-5xl">😕</p>
        <h1 className="font-display mt-3 text-2xl font-bold text-red-700">Payment Cancelled</h1>
        <p className="mt-2 text-gray-600">No money was charged. You can try again anytime.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard/vendor/subscription"
            className={cn(buttonVariants(), "bg-red-600 text-white hover:bg-red-700")}
          >
            Try Again
          </Link>
          <Link href="/dashboard/vendor" className={cn(buttonVariants({ variant: "outline" }))}>
            Back to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}