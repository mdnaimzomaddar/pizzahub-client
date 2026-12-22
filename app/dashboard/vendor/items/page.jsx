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
import { useRouter } from "next/navigation";
import ConfirmButton from "@/components/ConfirmButton";

const statusColor = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  inactive: "bg-gray-200 text-gray-700",
};

export default function MyItemsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  async function loadItems() {
    try {
      setItems(await apiFetch("/api/vendor/items"));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    apiFetch("/api/vendor/items")
      .then((data) => setItems(data))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, []);

  async function toggleAvailability(id) {
    try {
      const res = await apiFetch(`/api/vendor/items/${id}/availability`, { method: "PATCH" });
      toast.success(res.message);
      loadItems();
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function deleteItem(id) {
    // if (!window.confirm("Delete this item?")) return;
    try {
      await apiFetch(`/api/vendor/items/${id}`, { method: "DELETE" });
      toast.success("Item deleted");
      loadItems();
    } catch (error) {
      toast.error(error.message);
    }
  }

  if (loading) return <p className="animate-pulse text-gray-500">Loading your items...</p>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-red-700">My Menu Items</h1>

      {items.length === 0 ? (
        <p className="text-gray-500">You have not added any items yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item._id}>
                  <TableCell>
                    <img src={item.images?.[0]} alt={item.itemName} className="h-12 w-16 rounded object-cover" />
                  </TableCell>
                  <TableCell className="font-medium">{item.itemName}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>${item.price}</TableCell>
                  <TableCell>
                    <Badge className={`capitalize ${statusColor[item.status]}`}>{item.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => router.push(`/dashboard/vendor/items/${item._id}/edit`)}
                      >
                        Edit
                      </Button>
                      {["approved", "inactive"].includes(item.status) && (
                        <Button size="sm" variant="outline" onClick={() => toggleAvailability(item._id)}>
                          {item.status === "approved" ? "Turn Off" : "Turn On"}
                        </Button>
                      )}
                      <ConfirmButton
                        label="Delete"
                        title="Delete this item permanently?"
                        description="This will remove the item for everyone."
                        confirmLabel="Yes, delete"
                        onConfirm={() => deleteItem(item._id)}
                      />
                    </div>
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