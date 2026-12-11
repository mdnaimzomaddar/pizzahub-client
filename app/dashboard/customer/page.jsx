import ServerCheck from "@/components/ServerCheck";

export default function CustomerOverview() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-red-700">Customer Dashboard</h1>
      <p className="text-gray-600">Statistics will appear here soon.</p>
      <ServerCheck />
    </div>
  );
}