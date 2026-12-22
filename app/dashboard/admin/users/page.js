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

const roleColor = {
  admin: "bg-purple-100 text-purple-800",
  vendor: "bg-orange-100 text-orange-800",
  customer: "bg-blue-100 text-blue-800",
};

export default function ManageUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const { data: session } = authClient.useSession();

  async function loadUsers(currentSearch = search, currentRole = role) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (currentSearch) params.set("search", currentSearch);
      if (currentRole !== "all") params.set("role", currentRole);
      setUsers(await apiFetch(`/api/admin/users?${params.toString()}`));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
  if (!session?.user || session.user.role !== "admin") return;
  apiFetch("/api/admin/users")
    .then(setUsers)
    .catch((error) => toast.error(error.message))
    .finally(() => setLoading(false));
}, [session]);

  function handleSearch(e) {
    e.preventDefault();
    loadUsers();
  }

  function handleRoleFilter(value) {
    setRole(value);
    loadUsers(search, value);
  }

  async function toggleBlock(user) {
    const action = user.isBlocked ? "unblock" : "block";
    // if (!window.confirm(`Are you sure you want to ${action} ${user.name}?`)) return;

    try {
      const res = await apiFetch(`/api/admin/users/${user._id}/block`, {
        method: "PATCH",
        body: JSON.stringify({ isBlocked: !user.isBlocked }),
      });
      toast.success(res.message);
      loadUsers();
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-red-700">Manage Users</h1>

      <form onSubmit={handleSearch} className="mb-6 grid gap-3 sm:grid-cols-[1fr_200px_auto]">
        <Input
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select value={role} onValueChange={handleRoleFilter}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="vendor">Vendors</SelectItem>
            <SelectItem value="customer">Customers</SelectItem>
            <SelectItem value="admin">Admins</SelectItem>
          </SelectContent>
        </Select>
        <Button type="submit" className="bg-red-600 hover:bg-red-700">
          Search
        </Button>
      </form>

      {loading ? (
        <p className="animate-pulse text-gray-500">Loading users...</p>
      ) : users.length === 0 ? (
        <p className="text-gray-500">No users found.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user._id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Badge className={`capitalize ${roleColor[user.role]}`}>{user.role}</Badge>
                  </TableCell>
                  <TableCell className="capitalize">
                    {user.role === "vendor" ? user.subscriptionPlan || "free" : "-"}
                  </TableCell>
                  <TableCell>
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "-"}
                  </TableCell>
                  <TableCell>
                    {user.isBlocked ? (
                      <Badge className="bg-red-100 text-red-800">Blocked</Badge>
                    ) : (
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    {user.role !== "admin" && (
                      <ConfirmButton
                        label="Delete"
                        title="Delete this item permanently?"
                        description="This will remove the item for everyone."
                        confirmLabel="Yes, delete"
                        onConfirm={() => deleteItem(item._id)}
                      />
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