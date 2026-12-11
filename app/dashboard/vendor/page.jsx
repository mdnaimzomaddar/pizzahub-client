"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api-client";
import StatCard from "@/components/StatCard";
import { SimpleBarChart, SimplePieChart } from "@/components/Charts";

export default function VendorOverview() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    apiFetch("/api/stats/vendor")
      .then(setStats)
      .catch((error) => toast.error(error.message));
  }, []);

  if (!stats) return <p className="animate-pulse text-gray-500">Loading dashboard...</p>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-red-700">Vendor Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total Menu Items" value={stats.totalItems} />
        <StatCard label="Active Menu Items" value={stats.activeItems} color="text-green-600" />
        <StatCard label="Pending Orders" value={stats.pendingOrders} color="text-yellow-600" />
        <StatCard label="Accepted Orders" value={stats.acceptedOrders} color="text-green-600" />
        <StatCard label="Current Plan" value={stats.plan} color="text-orange-600" />
      </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <SimpleBarChart
          title="Orders Overview"
          data={[
            { name: "Pending", value: stats.pendingOrders },
            { name: "Accepted", value: stats.acceptedOrders },
          ]}
        />
        <SimplePieChart
          title="Menu Items"
          data={[
            { name: "Active", value: stats.activeItems },
            { name: "Other", value: Math.max(stats.totalItems - stats.activeItems, 0) },
          ]}
        />
      </div>
    </div>
  );
}