"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  approved: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  inactive: "bg-gray-200 text-gray-700",
};

export default function AdminItemsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const { data: session } = authClient.useSession();

  async function loadItems(currentSearch = search, currentStatus = status) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (currentSearch) params.set("search", currentSearch);
      if (currentStatus !== "all") params.set("status", currentStatus);
      setItems(await apiFetch(`/api/admin/items?${params.toString()}`));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!session?.user || session.user.role !== "admin") return;
    apiFetch("/api/admin/items")
      .then((data) => setItems(data))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, [session]);

  function handleSearch(e) {
    e.preventDefault();
    loadItems();
  }

  function handleStatusFilter(value) {
    setStatus(value);
    loadItems(search, value);
  }

  async function changeStatus(id, newStatus) {
    try {
      const res = await apiFetch(`/api/admin/items/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: newStatus }),
      });
      toast.success(res.message);
      loadItems();
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function deleteItem(id) {
     async function deleteItem(id) {
    try {
      await apiFetch(`/api/admin/items/${id}`, { method: "DELETE" });
      toast.success("Item deleted");
      loadItems();
    } catch (error) {
      toast.error(error.message);
    }
  }
    try {
      await apiFetch(`/api/admin/items/${id}`, { method: "DELETE" });
      toast.success("Item deleted");
      loadItems();
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-red-700">Manage Menu Items</h1>

      <form onSubmit={handleSearch} className="mb-6 grid gap-3 sm:grid-cols-[1fr_200px_auto]">
        <Input
          placeholder="Search by item name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select value={status} onValueChange={handleStatusFilter}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
        <Button type="submit" className="bg-red-600 hover:bg-red-700">
          Search
        </Button>
      </form>

      {loading ? (
        <p className="animate-pulse text-gray-500">Loading items...</p>
      ) : items.length === 0 ? (
        <p className="text-gray-500">No items found.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item._id}>
                  <TableCell>
                    <img
                      src={item.images?.[0]}
                      alt={item.itemName}
                      className="h-12 w-16 rounded object-cover"
                    />
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{item.itemName}</p>
                    <p className="text-xs text-gray-500">{item.category}</p>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm">{item.vendorName || "Unknown"}</p>
                    <p className="text-xs text-gray-500">{item.vendorEmail}</p>
                  </TableCell>
                  <TableCell>${item.price}</TableCell>
                  <TableCell>
                    <Badge className={`capitalize ${statusColor[item.status]}`}>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-2">
                      {item.status !== "approved" && (
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => changeStatus(item._id, "approved")}
                        >
                          Approve
                        </Button>
                      )}
                      {item.status !== "rejected" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => changeStatus(item._id, "rejected")}
                        >
                          Reject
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