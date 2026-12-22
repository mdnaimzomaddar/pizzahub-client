"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { FaCheckCircle, FaCrown } from "react-icons/fa";
import { apiFetch } from "@/lib/api-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ConfirmButton from "@/components/ConfirmButton";

const plans = [
  {
    key: "free",
    name: "Free",
    price: "$0",
    features: ["Max 3 active menu items", "Basic vendor dashboard", "Order management"],
  },
  {
    key: "premium",
    name: "Premium",
    price: "$10 / month",
    features: [
      "Unlimited active items",
      "Premium vendor badge",
      "Featured menu placement",
      "All Free features",
    ],
  },
];

export default function SubscriptionPage() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    apiFetch("/api/payment/status")
      .then(setStatus)
      .catch((error) => toast.error(error.message));
  }, []);

  async function upgrade() {
    setLoading(true);
    try {
      const { url } = await apiFetch("/api/payment/create-checkout-session", { method: "POST" });
      window.location.href = url; // Stripe এর পেজে যাও
    } catch (error) {
      toast.error(error.message);
      setLoading(false);
    }
  }

  async function cancelSubscription() {
    // if (!window.confirm("Cancel your Premium subscription?")) return;
    try {
      const res = await apiFetch("/api/payment/cancel-subscription", { method: "POST" });
      toast.success(res.message);
    } catch (error) {
      toast.error(error.message);
    }
  }

  if (!status) return <p className="animate-pulse text-gray-500">Loading subscription...</p>;

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-red-700">Subscription</h1>
      <p className="mb-6 text-gray-600">
        Current plan: <span className="font-semibold capitalize">{status.plan}</span>
        {status.plan === "premium" && status.expiresAt && (
          <> (renews on {new Date(status.expiresAt).toLocaleDateString()})</>
        )}
      </p>

      <div className="grid max-w-3xl gap-6 md:grid-cols-2">
        {plans.map((plan) => {
          const isCurrent = status.plan === plan.key;
          return (
            <Card key={plan.key} className={isCurrent ? "border-2 border-red-600" : ""}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  {plan.key === "premium" && <FaCrown className="text-yellow-500" />}
                  {plan.name}
                  {isCurrent && (
                    <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Current</Badge>
                  )}
                </CardTitle>
                <p className="text-2xl font-bold text-red-600">{plan.price}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-gray-700">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <FaCheckCircle className="text-green-600" /> {f}
                    </li>
                  ))}
                </ul>

                {plan.key === "premium" && status.plan === "free" && (
                  <Button
                    onClick={upgrade}
                    disabled={loading}
                    className="w-full bg-red-600 hover:bg-red-700"
                  >
                    {loading ? "Redirecting to Stripe..." : "Upgrade to Premium"}
                  </Button>
                )}
                {plan.key === "premium" && status.plan === "premium" && (
                  <ConfirmButton
                    label="Delete"
                    title="Delete this item permanently?"
                    description="This will remove the item for everyone."
                    confirmLabel="Yes, delete"
                    onConfirm={() => deleteItem(item._id)}
                  />
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}