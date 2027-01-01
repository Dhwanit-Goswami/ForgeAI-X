import type { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";

interface AuthShellProps {
  title: string;
  subtitle: string;
  badge?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthShell({ title, subtitle, badge, children, footer }: AuthShellProps) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Left Brand Panel matching Sidebar Identity */}
      <div className="pr-sidebar-gradient flex flex-col justify-between p-8 text-white lg:w-5/12 lg:p-12">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E11D48] text-sm font-extrabold text-white shadow-sm">
              GU
            </div>
            <div>
              <p className="text-sm font-bold tracking-wide">Ganpat University</p>
              <p className="text-xs text-purple-200/80">Career Intelligence & Placement</p>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] text-sm font-extrabold">
              P
            </span>
            <span className="text-xl font-bold tracking-tight">PlacementReady</span>
          </div>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-purple-100/90">
            Choose your target role, validate your current proficiency through reviewed topic
            assessments, and follow a prioritized learning roadmap grounded in employer demand.
          </p>
        </div>

        <div className="mt-10 rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-purple-100/85">
          <div className="flex items-center gap-2 font-semibold text-white">
            <ShieldCheck className="h-4 w-4 text-purple-300" />
            <span>Role-Based Access & Data Privacy</span>
          </div>
          <p className="mt-1.5 leading-relaxed">
            Skill-match scores are guidance only and do not predict hiring or placement. All
            sessions are authenticated and role-verified on the backend.
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-1 items-center justify-center bg-[#F8F7FC] p-6 sm:p-10">
        <div className="pr-card w-full max-w-md p-7 sm:p-8">
          {badge && (
            <span className="inline-block rounded-full bg-[#F3E8FF] px-3 py-1 text-xs font-semibold text-[#6D28D9]">
              {badge}
            </span>
          )}
          <div className="mt-3 flex items-center gap-2.5">
            <span className="h-6 w-1 rounded-full bg-[#6D28D9]" aria-hidden="true" />
            <h1 className="text-2xl font-bold text-[#0F172A]">{title}</h1>
          </div>
          <p className="mt-1 pl-3.5 text-sm text-[#64748B]">{subtitle}</p>

          <div className="mt-6">{children}</div>

          {footer && <div className="mt-6 border-t border-[#E2E8F0] pt-4 text-center">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
