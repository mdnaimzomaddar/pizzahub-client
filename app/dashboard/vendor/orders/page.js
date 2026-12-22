"use client";

import { useEffect, useState } from "react";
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
import ConfirmButton from "@/components/ConfirmButton";

const statusColor = {
  pending: "bg-yellow-100 text-yellow-800",
  accepted: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  cancelled: "bg-gray-200 text-gray-700",
};

export default function VendorOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadOrders() {
    try {
      setOrders(await apiFetch("/api/vendor-orders"));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    apiFetch("/api/vendor-orders")
      .then(setOrders)
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, []);

  async function updateOrder(id, status) {
    try {
      const res = await apiFetch(`/api/vendor-orders/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast.success(res.message);
      loadOrders();
    } catch (error) {
      toast.error(error.message);
    }
  }

  if (loading) return <p className="animate-pulse text-gray-500">Loading orders...</p>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-red-700">Customer Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">No orders received yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Delivery Date</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell>
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-xs text-gray-500">{order.customerEmail}</p>
                  </TableCell>
                  <TableCell>{order.itemName || "Removed item"}</TableCell>
                  <TableCell>{new Date(order.deliveryDate).toLocaleDateString()}</TableCell>
                  <TableCell className="max-w-48 whitespace-normal">{order.deliveryAddress}</TableCell>
                  <TableCell className="max-w-48 whitespace-normal">{order.message || "-"}</TableCell>
                  <TableCell>
                    <Badge className={`capitalize ${statusColor[order.status]}`}>{order.status}</Badge>
                  </TableCell>
                  <TableCell>
                    {order.status === "pending" && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => updateOrder(order._id, "accepted")}
                        >
                          Accept
                        </Button>
                        <ConfirmButton
                          label="Delete"
                          title="Delete this item permanently?"
                          description="This will remove the item for everyone."
                          confirmLabel="Yes, delete"
                          onConfirm={() => deleteItem(item._id)}
                        />
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}