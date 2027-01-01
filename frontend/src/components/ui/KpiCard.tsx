import type { ReactNode } from "react";
import { Card } from "./Card";
import { cn } from "../../utils/format";

interface KpiCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  caption?: string;
  iconBgClass?: string;
}

export function KpiCard({
  label,
  value,
  icon,
  delta,
  deltaTone = "neutral",
  caption,
  iconBgClass = "bg-[#F3E8FF] text-[#6D28D9]",
}: KpiCardProps) {
  return (
    <Card className="flex items-start gap-3.5 p-4">
      <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", iconBgClass)}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-medium text-[#64748B]">{label}</p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="tabular-nums text-2xl font-bold text-[#0F172A]">{value}</span>
          {delta && (
            <span
              className={cn(
                "text-xs font-semibold",
                deltaTone === "positive" && "text-[#15803D]",
                deltaTone === "negative" && "text-[#B91C1C]",
                deltaTone === "neutral" && "text-[#64748B]"
              )}
            >
              {delta}
            </span>
          )}
        </div>
        {caption && <p className="mt-0.5 text-[11px] text-[#64748B]">{caption}</p>}
      </div>
    </Card>
  );
}
