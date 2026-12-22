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
  const [state, setState] = useState("checking"); // checking | premium | pending
  const [tx, setTx] = useState(null);

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) {
      router.replace("/login");
      return;
    }

    // Premium নিজে দিই না: webhook শেষ হয়েছে কিনা সার্ভারকে জিজ্ঞেস করি
    let tries = 0;
    const timer = setInterval(async () => {
      tries++;
      try {
        const res = await apiFetch("/api/payment/status");
        if (res.plan === "premium") {
          clearInterval(timer);
          setState("premium");
          apiFetch("/api/payment/latest").then(setTx).catch(() => {});
          return;
        }
      } catch (error) {
        // আবার চেষ্টা হবে
      }
      if (tries >= 10) {
        clearInterval(timer);
        setState("pending");
      }
    }, 2000);

    return () => clearInterval(timer);
  }, [isPending, session, router]);

  return (
    <main className="bg-orange-50 px-4 py-20">
      <div className="mx-auto max-w-md rounded-xl border bg-white p-8 text-center shadow-sm">
        <p className="text-5xl">{state === "premium" ? "🎉" : "⏳"}</p>
        <h1 className="font-display mt-3 text-2xl font-bold text-red-700">
          {state === "premium" ? "Payment Successful!" : "Confirming your payment..."}
        </h1>

        {state === "checking" && (
          <p className="mt-2 text-gray-600">Please wait while we verify your payment with Stripe.</p>
        )}
        {state === "pending" && (
          <p className="mt-2 text-gray-600">
            Verification is taking longer than usual. Premium will activate automatically once Stripe confirms.
          </p>
        )}

        {state === "premium" && (
          <>
            <p className="mt-2 text-gray-600">Your Premium subscription is now active.</p>
            {tx && (
              <div className="mt-5 space-y-2 rounded-lg bg-orange-50 p-4 text-left text-sm">
                <p>
                  <span className="font-semibold">Plan:</span> <span className="capitalize">{tx.plan}</span>
                </p>
                <p>
                  <span className="font-semibold">Amount:</span> {tx.amount} {tx.currency?.toUpperCase()}
                </p>
                <p>
                  <span className="font-semibold">Date:</span> {new Date(tx.createdAt).toLocaleString()}
                </p>
                <p className="break-all">
                  <span className="font-semibold">Transaction ID:</span> {tx.transactionId}
                </p>
              </div>
            )}
          </>
        )}

        <Link
          href="/dashboard/vendor"
          className={cn(buttonVariants(), "mt-6 bg-red-600 text-white hover:bg-red-700")}
        >
          Back to Vendor Dashboard
        </Link>
      </div>
    </main>
  );
}