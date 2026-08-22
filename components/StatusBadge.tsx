"use client";

import React from "react";
import { Plane, CheckCircle2, XCircle, Clock } from "lucide-react";

interface StatusBadgeProps {
  status: "PRESENT" | "ABSENT" | "ON_LEAVE" | "HALF_DAY" | string;
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
}

export default function StatusBadge({ status, size = "md", showIcon = true }: StatusBadgeProps) {
  const normalized = (status || "ABSENT").toUpperCase();

  const configs: Record<
    string,
    { label: string; bg: string; text: string; border: string; dot: string; icon: React.ComponentType<{ className?: string }> }
  > = {
    PRESENT: {
      label: "Present",
      bg: "bg-emerald-950/40",
      text: "text-emerald-400",
      border: "border-emerald-500/30",
      dot: "bg-[#22c55e]",
      icon: CheckCircle2,
    },
    ABSENT: {
      label: "Absent",
      bg: "bg-red-950/40",
      text: "text-red-400",
      border: "border-red-500/30",
      dot: "bg-[#ef4444]",
      icon: XCircle,
    },
    ON_LEAVE: {
      label: "On Leave",
      bg: "bg-amber-950/40",
      text: "text-amber-400",
      border: "border-amber-500/30",
      dot: "bg-amber-400",
      icon: Plane,
    },
    HALF_DAY: {
      label: "Half Day",
      bg: "bg-blue-950/40",
      text: "text-blue-400",
      border: "border-blue-500/30",
      dot: "bg-blue-400",
      icon: Clock,
    },
  };

  const current = configs[normalized] || configs.ABSENT;
  const Icon = current.icon;

  const sizeClasses = {
    sm: "px-2 py-0.5 text-[10px] gap-1",
    md: "px-2.5 py-1 text-xs gap-1.5",
    lg: "px-3.5 py-1.5 text-sm gap-2",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium border ${current.bg} ${current.text} ${current.border} ${sizeClasses[size]}`}
    >
      {showIcon && (
        normalized === "ON_LEAVE" ? (
          <Plane className="h-3 w-3" />
        ) : (
          <span className={`h-1.5 w-1.5 rounded-full ${current.dot}`} />
        )
      )}
      <span>{current.label}</span>
    </span>
  );
}