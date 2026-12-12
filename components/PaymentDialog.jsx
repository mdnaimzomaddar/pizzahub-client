"use client";

import { useState } from "react";
import { toast } from "sonner";
import { FaCreditCard, FaLock } from "react-icons/fa";
import { apiFetch } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function PaymentDialog({ order, open, onClose, onPaid }) {
  const [loading, setLoading] = useState(false);
  const [card, setCard] = useState({ name: "", number: "", expiry: "", cvc: "" });

  function handleChange(e) {
    setCard({ ...card, [e.target.name]: e.target.value });
  }

  async function handlePay(e) {
    e.preventDefault();

    const digits = card.number.replace(/\s/g, "");
    if (!/^\d{16}$/.test(digits)) return toast.error("Enter a 16 digit card number");
    if (!/^\d{2}\/\d{2}$/.test(card.expiry)) return toast.error("Expiry must be MM/YY");
    if (!/^\d{3}$/.test(card.cvc)) return toast.error("CVC must be 3 digits");

    setLoading(true);
    try {
      // কার্ডের তথ্য server এ যায় না, শুধু order id যায়
      await new Promise((resolve) => setTimeout(resolve, 1200)); // প্রক্রিয়া চলছে বোঝাতে
      const res = await apiFetch(`/api/orders/${order._id}/pay`, { method: "PATCH" });
      toast.success(res.message);
      setCard({ name: "", number: "", expiry: "", cvc: "" });
      onPaid();
      onClose();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-700">
            <FaCreditCard /> Pay for your order
          </DialogTitle>
          <DialogDescription>
            {order?.itemName} — ${order?.itemPrice}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handlePay} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cardName">Name on card</Label>
            <Input id="cardName" name="name" required value={card.name} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cardNumber">Card number</Label>
            <Input
              id="cardNumber"
              name="number"
              required
              inputMode="numeric"
              placeholder="4242 4242 4242 4242"
              value={card.number}
              onChange={handleChange}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expiry">Expiry</Label>
              <Input id="expiry" name="expiry" required placeholder="MM/YY" value={card.expiry} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cvc">CVC</Label>
              <Input id="cvc" name="cvc" required placeholder="123" value={card.cvc} onChange={handleChange} />
            </div>
          </div>

          <p className="flex items-center gap-2 rounded-md bg-orange-100 p-2 text-xs text-orange-800">
            <FaLock /> Demo payment only. No real money is charged and card details are not saved.
          </p>

          <Button type="submit" disabled={loading} className="w-full bg-green-600 hover:bg-green-700">
            {loading ? "Processing payment..." : `Pay $${order?.itemPrice ?? ""}`}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}