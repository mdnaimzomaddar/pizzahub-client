"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api-client";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function OrderForm({ item }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ deliveryDate: "", deliveryAddress: "", message: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await apiFetch("/api/orders", {
        method: "POST",
        body: JSON.stringify({ itemId: item._id, ...form }),
      });
      toast.success("Order placed successfully!");
      router.push("/dashboard/customer/orders");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (isPending) {
    return <p className="animate-pulse text-gray-500">Checking your account...</p>;
  }

  // লগইন নেই
  if (!user) {
    return (
      <Link href="/login" className={cn(buttonVariants({ size: "lg" }), "bg-red-600 text-white hover:bg-red-700")}>
        Sign In to Order
      </Link>
    );
  }

  // admin বা vendor order করতে পারবে না
  if (user.role !== "customer") {
    return (
      <p className="rounded-md bg-orange-100 p-3 text-sm text-orange-800">
        Only customers can place orders. You are logged in as {user.role}.
      </p>
    );
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl text-red-700">Place Your Order</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="deliveryDate">Delivery Date</Label>
            <Input
              id="deliveryDate"
              type="date"
              name="deliveryDate"
              min={today}
              required
              value={form.deliveryDate}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="deliveryAddress">Delivery Address</Label>
            <Input
              id="deliveryAddress"
              name="deliveryAddress"
              required
              value={form.deliveryAddress}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Special Instructions (optional)</Label>
            <Textarea id="message" name="message" rows={3} value={form.message} onChange={handleChange} />
          </div>
          <Button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700">
            {loading ? "Placing order..." : "Place Order"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}