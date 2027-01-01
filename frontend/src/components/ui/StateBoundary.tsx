import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, Lock, Inbox, Loader2 } from "lucide-react";
import { Button } from "./Button";
import { cn } from "../../utils/format";

export function AlertBanner({
  tone = "info",
  title,
  message,
  className,
}: {
  tone?: "success" | "error" | "warning" | "info";
  title?: string;
  message: string;
  className?: string;
}) {
  const styles = {
    success: "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]",
    error: "border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]",
    warning: "border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]",
    info: "border-[#DDD6FE] bg-[#F5F3FF] text-[#6D28D9]",
  }[tone];

  const Icon = tone === "success" ? CheckCircle2 : tone === "error" ? AlertCircle : Info;

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm", styles, className)}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <p>{message}</p>
      </div>
    </div>
  );
}

export function LoadingState({ message = "Loading..." }: { message?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pr-card flex flex-col items-center justify-center gap-3 p-10 text-center"
    >
      <Loader2 className="h-7 w-7 animate-spin text-[#6D28D9]" aria-hidden="true" />
      <p className="text-sm font-medium text-[#64748B]">{message}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="pr-card flex flex-col items-center justify-center gap-2.5 p-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E8FF] text-[#6D28D9]">
        <Inbox className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-[#0F172A]">{title}</h3>
      <p className="max-w-md text-sm text-[#64748B]">{description}</p>
      {actionLabel && onAction && (
        <Button size="sm" className="mt-2" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div role="alert" className="pr-card flex flex-col items-center justify-center gap-2.5 p-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FEE2E2] text-[#B91C1C]">
        <AlertCircle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-[#0F172A]">{title}</h3>
      <p className="max-w-md text-sm text-[#64748B]">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" className="mt-2" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}

export function PermissionDeniedState({
  message = "You do not have permission to access this portal section.",
  action,
}: {
  message?: string;
  action?: ReactNode;
}) {
  return (
    <div role="alert" className="pr-card mx-auto max-w-lg p-10 text-center">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E8FF] text-[#6D28D9]">
        <Lock className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">403 Forbidden</p>
      <h2 className="mt-1 text-xl font-bold text-[#0F172A]">Permission Denied</h2>
      <p className="mt-2 text-sm text-[#64748B]">{message}</p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}
