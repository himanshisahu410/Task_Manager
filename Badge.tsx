// src/components/common/Badge.tsx
import "./Common.css";

interface BadgeProps {
  label: string;
  type: "priority" | "status";
}

const priorityClass: Record<string, string> = {
  Low: "badge-low",
  Medium: "badge-medium",
  High: "badge-high",
};

const statusClass: Record<string, string> = {
  Pending: "badge-pending",
  InProgress: "badge-inprogress",
  Completed: "badge-completed",
};

const Badge = ({ label, type }: BadgeProps) => {
  const className =
    type === "priority" ? priorityClass[label] : statusClass[label];

  const displayLabel = label === "InProgress" ? "In Progress" : label;

  return <span className={`badge ${className}`}>{displayLabel}</span>;
};

export default Badge;