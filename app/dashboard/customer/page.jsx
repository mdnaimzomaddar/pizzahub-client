"use client";
import { SimpleBarChart } from "@/components/Charts";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api-client";
import StatCard from "@/components/StatCard";

export default function CustomerOverview() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    apiFetch("/api/stats/customer")
      .then(setStats)
      .catch((error) => toast.error(error.message));
  }, []);

  if (!stats) return <p className="animate-pulse text-gray-500">Loading dashboard...</p>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-red-700">Customer Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Orders" value={stats.total} />
        <StatCard label="Pending" value={stats.pending} color="text-yellow-600" />
        <StatCard label="Accepted" value={stats.accepted} color="text-green-600" />
        <StatCard label="Rejected" value={stats.rejected} color="text-gray-600" />
      </div>
      <div className="mt-8">
        <SimpleBarChart
          title="My Orders by Status"
          data={[
            { name: "Pending", value: stats.pending },
            { name: "Accepted", value: stats.accepted },
            { name: "Rejected", value: stats.rejected },
          ]}
        />
      </div>
    </div>
  );
}