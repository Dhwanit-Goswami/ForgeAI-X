import type { ReactNode } from "react";
import { cn } from "../../utils/format";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return <div className={cn("pr-card p-5", className)}>{children}</div>;
}

interface CardHeaderProps {
  title: string;
  icon?: ReactNode;
  action?: ReactNode;
  subtitle?: string;
}

export function CardHeader({ title, icon, action, subtitle }: CardHeaderProps) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div>
        <div className="flex items-center gap-2">
          {icon && <span className="text-[#6D28D9]">{icon}</span>}
          <h2 className="text-base font-semibold text-[#0F172A]">{title}</h2>
        </div>
        {subtitle && <p className="mt-0.5 text-xs text-[#64748B]">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
