"use client";

import { Fragment, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import OrderTimeline from "@/components/OrderTimeline";
import PaymentDialog from "@/components/PaymentDialog";
import ConfirmButton from "@/components/ConfirmButton";

const statusColor = {
  pending: "bg-yellow-100 text-yellow-800",
  accepted: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  cancelled: "bg-gray-200 text-gray-700",
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null);
  const [payOrder, setPayOrder] = useState(null);

  async function loadOrders() {
    try {
      setOrders(await apiFetch("/api/orders/my"));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    apiFetch("/api/orders/my")
      .then(setOrders)
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, []);

  async function cancelOrder(id) {
    // if (!window.confirm("Cancel this order?")) return;
    try {
      const res = await apiFetch(`/api/orders/${id}/cancel`, { method: "PATCH" });
      toast.success(res.message);
      loadOrders();
    } catch (error) {
      toast.error(error.message);
    }
  }

  if (loading) return <p className="animate-pulse text-gray-500">Loading your orders...</p>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-red-700">My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">You have not placed any orders yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Delivery Date</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Requested On</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <Fragment key={order._id}>
                  <TableRow>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img
                          src={order.itemImage}
                          alt={order.itemName}
                          className="h-12 w-16 rounded object-cover"
                        />
                        <span className="font-medium">{order.itemName || "Removed item"}</span>
                      </div>
                    </TableCell>
                    <TableCell>{order.vendorName || "Unknown"}</TableCell>
                    <TableCell>{new Date(order.deliveryDate).toLocaleDateString()}</TableCell>
                    <TableCell className="max-w-48 whitespace-normal">
                      {order.deliveryAddress}
                    </TableCell>
                    <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge className={`capitalize ${statusColor[order.status]}`}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setOpenId(openId === order._id ? null : order._id)}
                        >
                          {openId === order._id ? "Hide" : "Details"}
                        </Button>

                        {order.status === "pending" && (
                          <ConfirmButton
                            label="Cancel"
                            title="Cancel this order?"
                            description="The vendor will be notified that you no longer want this order."
                            confirmLabel="Yes, cancel"
                            onConfirm={() => cancelOrder(order._id)}
                          />
                        )}

                        {order.status === "accepted" &&
                          (order.paymentStatus === "paid" ? (
                            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                              Paid ✓
                            </Badge>
                          ) : (
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => setPayOrder(order)}
                            >
                              Pay Now
                            </Button>
                          ))}
                      </div>
                    </TableCell>
                  </TableRow>

                  {openId === order._id && (
                    <TableRow>
                      <TableCell colSpan={7} className="bg-orange-50">
                        <OrderTimeline order={order} />
                      </TableCell>
                    </TableRow>
                  )}
                </Fragment>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <PaymentDialog
        order={payOrder}
        open={!!payOrder}
        onClose={() => setPayOrder(null)}
        onPaid={loadOrders}
      />
    </div>
  );
}