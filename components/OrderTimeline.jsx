import { FaCheckCircle, FaTimesCircle, FaClock, FaBan } from "react-icons/fa";

export default function OrderTimeline({ order }) {
  const placed = { label: "Order placed", date: order.createdAt, icon: FaCheckCircle, color: "text-green-600" };

  const steps = [placed];

  if (order.status === "pending") {
    steps.push({ label: "Waiting for restaurant", icon: FaClock, color: "text-yellow-500" });
  }
  if (order.status === "accepted") {
    steps.push({ label: "Accepted by restaurant", icon: FaCheckCircle, color: "text-green-600" });
  }
  if (order.status === "rejected") {
    steps.push({ label: "Rejected by restaurant", icon: FaTimesCircle, color: "text-red-600" });
  }
  if (order.status === "cancelled") {
    steps.push({ label: "Cancelled by you", icon: FaBan, color: "text-gray-500" });
  }

  return (
    <ol className="space-y-3 border-l-2 border-orange-200 pl-5">
      {steps.map((step) => {
        const Icon = step.icon;
        return (
          <li key={step.label} className="relative">
            <Icon className={`absolute -left-[1.85rem] top-0.5 rounded-full bg-white ${step.color}`} />
            <p className="text-sm font-semibold text-gray-800">{step.label}</p>
            {step.date && (
              <p className="text-xs text-gray-500">{new Date(step.date).toLocaleString()}</p>
            )}
          </li>
        );
      })}
    </ol>
  );
}