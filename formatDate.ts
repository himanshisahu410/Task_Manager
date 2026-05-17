// src/utils/formatDate.ts

export const formatDate = (date: string | null): string => {
  if (!date) return "No due date";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const isOverdue = (date: string | null, status: string): boolean => {
  if (!date || status === "Completed") return false;
  return new Date(date) < new Date();
};

export const formatRelativeDate = (date: string): string => {
  const now = new Date();
  const d = new Date(date);
  const diffDays = Math.floor((d.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays === -1) return "Yesterday";
  if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
  return `In ${diffDays} days`;
};