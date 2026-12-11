import { Card, CardContent } from "@/components/ui/card";

export default function StatCard({ label, value, color = "text-red-600" }) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-sm text-gray-500">{label}</p>
        <p className={`mt-1 text-3xl font-bold capitalize ${color}`}>{value}</p>
      </CardContent>
    </Card>
  );
}