"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api-client";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [plan, setPlan] = useState("checking");

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) {
      router.replace("/login");
      return;
    }

    // webhook আসতে কয়েক সেকেন্ড লাগতে পারে, তাই কয়েকবার চেষ্টা করি
    let tries = 0;
    const timer = setInterval(async () => {
      tries++;
      try {
        const res = await apiFetch("/api/payment/status");
        if (res.plan === "premium") {
          setPlan("premium");
          clearInterval(timer);
          return;
        }
      } catch (error) {
        // ঠিক আছে, আবার চেষ্টা হবে
      }
      if (tries >= 10) {
        setPlan("pending");
        clearInterval(timer);
      }
    }, 2000);

    return () => clearInterval(timer);
  }, [isPending, session, router]);

  return (
    <main className="bg-orange-50 px-4 py-20">
      <div className="mx-auto max-w-md rounded-xl border bg-white p-8 text-center shadow-sm">
        <p className="text-5xl">{plan === "premium" ? "🎉" : "⏳"}</p>
        <h1 className="mt-3 text-2xl font-bold text-red-700">
          {plan === "premium" ? "Payment Successful!" : "Confirming your payment..."}
        </h1>
        <p className="mt-2 text-gray-600">
          {plan === "premium" && "Your Premium subscription is now active."}
          {plan === "checking" && "Please wait while we verify your payment with Stripe."}
          {plan === "pending" &&
            "Verification is taking longer than usual. Premium will activate automatically once Stripe confirms."}
        </p>
        <Link
          href="/dashboard/vendor/subscription"
          className={cn(buttonVariants(), "mt-6 bg-red-600 text-white hover:bg-red-700")}
        >
          Go to Subscription
        </Link>
      </div>
    </main>
  );
}