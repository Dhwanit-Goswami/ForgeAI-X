import { ArrowRight, BookOpen, Briefcase, Calendar, ClipboardCheck, Target, Users, Zap } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { PageHeader } from "../../components/ui/PageHeader";
import { KpiCard } from "../../components/ui/KpiCard";
import { Card, CardHeader } from "../../components/ui/Card";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { AlertBanner } from "../../components/ui/StateBoundary";
import { DonutChartCard, type DonutSlice } from "../../components/charts/DonutChartCard";

const PLACEHOLDER_READINESS_SLICES: DonutSlice[] = [
  { name: "Assessed (Placeholder)", value: 0, color: "#6D28D9" },
  { name: "Not Yet Assessed", value: 100, color: "#E2E8F0" },
];

export function StudentDashboardPage() {
  const { user } = useAuth();
  const firstName = user?.full_name.split(" ")[0] || "Student";

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome, ${firstName}`}
        subtitle="Student Portal — Foundation Shell (awaiting Phase B profile & assessment APIs)."
      />

      <AlertBanner
        tone="info"
        title="Foundation Preview"
        message="This is the Student Dashboard structural shell. Real readiness scores, assessment coverage, and roadmap recommendations will populate once Phase B APIs are connected."
      />

      {/* Top KPI Row (4 cards matching Figma 1:62) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Placement Readiness"
          value="—"
          caption="Not yet assessed (Phase B)"
          icon={<Target className="h-5 w-5" />}
        />
        <KpiCard
          label="Assessment Coverage"
          value="0%"
          caption="No topic tests taken"
          icon={<ClipboardCheck className="h-5 w-5" />}
          iconBgClass="bg-[#DBEAFE] text-[#1D4ED8]"
        />
        <KpiCard
          label="Target Role"
          value="Unselected"
          caption="BA / DA / Project Coordinator"
          icon={<Briefcase className="h-5 w-5" />}
          iconBgClass="bg-[#FEF3C7] text-[#B45309]"
        />
        <KpiCard
          label="Roadmap Actions"
          value="0"
          caption="Pending skill-gap analysis"
          icon={<Users className="h-5 w-5" />}
          iconBgClass="bg-[#DCFCE7] text-[#15803D]"
        />
      </div>

      {/* Middle 2-column grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <DonutChartCard
          title="Your Placement Readiness (Placeholder)"
          icon={<Target className="h-4 w-4" />}
          centerValue="—"
          centerLabel="Guidance Only"
          data={PLACEHOLDER_READINESS_SLICES}
        />

        <Card>
          <CardHeader
            title="Onboarding Checklist"
            icon={<ClipboardCheck className="h-4 w-4" />}
            subtitle="Core student workflow (v2.3 / v2.4)"
          />
          <ul className="space-y-2.5 text-sm">
            {[
              { label: "Sign in to PlacementReady", status: "Done", tone: "success" as const },
              { label: "Select target role (BA / DA / PC)", status: "Phase B", tone: "purple" as const },
              { label: "Complete skill profile & self-ratings", status: "Phase B", tone: "purple" as const },
              { label: "Take reviewed topic assessments", status: "Phase B", tone: "purple" as const },
            ].map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between rounded-lg border border-[#E2E8F0] px-3.5 py-2.5"
              >
                <span className="text-[#0F172A]">{item.label}</span>
                <StatusBadge tone={item.tone}>{item.status}</StatusBadge>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Bottom 2-column grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader title="Upcoming Schedule" icon={<Calendar className="h-4 w-4" />} />
          <p className="text-sm text-[#64748B]">
            No scheduled assessments or campus drives yet. Events will appear here when Phase B/C
            scheduling APIs are implemented.
          </p>
        </Card>

        <Card>
          <CardHeader title="Quick Actions" icon={<Zap className="h-4 w-4" />} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Assessments", icon: ClipboardCheck },
              { label: "My Skills", icon: Target },
              { label: "Roadmap", icon: BookOpen },
              { label: "Opportunities", icon: Briefcase },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <div
                  key={action.label}
                  className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8F7FC] p-3 text-xs font-medium text-[#0F172A]"
                >
                  <Icon className="mb-3 h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
                  <span className="flex items-center justify-between">
                    {action.label}
                    <ArrowRight className="h-3.5 w-3.5 text-[#6D28D9]" aria-hidden="true" />
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
