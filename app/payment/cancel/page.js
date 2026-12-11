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
        <h1 className="mt-3 text-2xl font-bold text-red-700">Payment Cancelled</h1>
        <p className="mt-2 text-gray-600">No money was charged. You can try again anytime.</p>
        <Link
          href="/dashboard/vendor/subscription"
          className={cn(buttonVariants(), "mt-6 bg-red-600 text-white hover:bg-red-700")}
        >
          Back to Subscription
        </Link>
      </div>
    </main>
  );
}