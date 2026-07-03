import { AlertCircle } from "lucide-react";

export const PriorityIcon = ({ priority }) => {
  const colors = {
    urgent: "text-red-500",
    high: "text-orange-500",
    medium: "text-blue-600",
    low: "text-gray-400",
  };
  return (
    <AlertCircle size={16} className={colors[priority] || "text-gray-300"} />
  );
};
