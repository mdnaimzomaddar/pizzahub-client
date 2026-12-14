"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api-client";
import StatCard from "@/components/StatCard";
import { SimpleBarChart, SimplePieChart } from "@/components/Charts";
import { authClient } from "@/lib/auth-client";

export default function AdminOverview() {
  const [stats, setStats] = useState(null);
  const { data: session } = authClient.useSession();

  useEffect(() => {
    if (!session?.user || session.user.role !== "admin") return;
    apiFetch("/api/stats/admin")
      .then(setStats)
      .catch((error) => toast.error(error.message));
  }, [session]);

  if (!stats) return <p className="animate-pulse text-gray-500">Loading dashboard...</p>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-red-700">Admin Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total Users" value={stats.totalUsers} />
        <StatCard label="Total Vendors" value={stats.totalVendors} color="text-orange-600" />
        <StatCard label="Total Customers" value={stats.totalCustomers} color="text-green-600" />
        <StatCard label="Total Menu Items" value={stats.totalItems} />
        <StatCard label="Pending Menu Items" value={stats.pendingItems} color="text-yellow-600" />
        <StatCard label="Total Transactions" value={stats.totalTransactions} color="text-blue-600" />
      </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <SimplePieChart
          title="Users by Role"
          data={[
            { name: "Vendors", value: stats.totalVendors },
            { name: "Customers", value: stats.totalCustomers },
          ]}
        />
        <SimpleBarChart
          title="Menu Items"
          data={[
            { name: "Total", value: stats.totalItems },
            { name: "Pending", value: stats.pendingItems },
            { name: "Approved/Other", value: Math.max(stats.totalItems - stats.pendingItems, 0) },
          ]}
        />
      </div>
    </div>
  );
}