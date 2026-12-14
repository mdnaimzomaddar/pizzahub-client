"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const statusColor = {
  paid: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800",
  pending: "bg-yellow-100 text-yellow-800",
};

export default function TransactionsPage() {
  const { data: session } = authClient.useSession();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user || session.user.role !== "admin") return;
    apiFetch("/api/admin/transactions")
      .then(setTransactions)
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, [session]);

  if (loading) return <p className="animate-pulse text-gray-500">Loading transactions...</p>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-red-700">Transactions</h1>

      {transactions.length === 0 ? (
        <p className="text-gray-500">No transactions yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((t) => (
                <TableRow key={t._id}>
                  <TableCell>
                    <p className="font-medium">{t.vendorName || "Unknown"}</p>
                    <p className="text-xs text-gray-500">{t.vendorEmail}</p>
                  </TableCell>
                  <TableCell className="capitalize">{t.plan}</TableCell>
                  <TableCell>
                    {t.amount} {t.currency?.toUpperCase()}
                  </TableCell>
                  <TableCell>
                    <Badge className={`capitalize ${statusColor[t.status]}`}>{t.status}</Badge>
                  </TableCell>
                  <TableCell>{new Date(t.createdAt).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}