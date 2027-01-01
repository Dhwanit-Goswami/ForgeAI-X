import { BarChart3, Briefcase, ClipboardCheck, ShieldCheck, Users, Zap } from "lucide-react";
import { PageHeader } from "../../components/ui/PageHeader";
import { KpiCard } from "../../components/ui/KpiCard";
import { Card, CardHeader } from "../../components/ui/Card";
import { AlertBanner } from "../../components/ui/StateBoundary";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { DonutChartCard, type DonutSlice } from "../../components/charts/DonutChartCard";

const PLACEHOLDER_COHORT_SLICES: DonutSlice[] = [
  { name: "Awaiting Cohort Data", value: 100, color: "#E2E8F0" },
];

export function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Dashboard"
        subtitle="University Administration — Foundation Shell (awaiting Phase C analytics & management APIs)."
        actions={<StatusBadge tone="purple">RBAC Protected: Admin</StatusBadge>}
      />

      <AlertBanner
        tone="info"
        title="Foundation Preview"
        message="This is the Admin Dashboard structural shell. Institutional KPIs, JD skill-demand analytics, and anonymized cohort reports will populate in Phases B and C."
      />

      {/* Top KPI Row (4 cards matching Figma 1:64) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Total Students"
          value="—"
          caption="Pending Phase C directory API"
          icon={<Users className="h-5 w-5" />}
        />
        <KpiCard
          label="Active Assessments"
          value="—"
          caption="Pending Phase B/C assessment API"
          icon={<ClipboardCheck className="h-5 w-5" />}
          iconBgClass="bg-[#DBEAFE] text-[#1D4ED8]"
        />
        <KpiCard
          label="Curated JDs"
          value="0 / 90"
          caption="Target: 30 per initial role"
          icon={<Briefcase className="h-5 w-5" />}
          iconBgClass="bg-[#FEF3C7] text-[#B45309]"
        />
        <KpiCard
          label="Cohort Analytics"
          value="—"
          caption="Anonymized aggregation"
          icon={<BarChart3 className="h-5 w-5" />}
          iconBgClass="bg-[#DCFCE7] text-[#15803D]"
        />
      </div>

      {/* Middle 3-column grid matching Figma 1:64 */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <DonutChartCard
          title="Cohort Readiness (Placeholder)"
          icon={<ShieldCheck className="h-4 w-4" />}
          centerValue="—"
          centerLabel="Phase C"
          data={PLACEHOLDER_COHORT_SLICES}
        />

        <Card>
          <CardHeader
            title="Role-Wise Skill Demand"
            icon={<BarChart3 className="h-4 w-4" />}
            subtitle="BA, Data Analyst, Project Coordinator"
          />
          <p className="text-sm text-[#64748B]">
            Job-description skill demand charts will render here once the ~90 JD dataset and
            normalization service are implemented in Phase B.
          </p>
        </Card>

        <Card>
          <CardHeader title="Quick Actions (Planned)" icon={<Zap className="h-4 w-4" />} />
          <div className="space-y-2 text-xs font-medium">
            {[
              "Manage Job Descriptions (Phase B/C)",
              "Review Extracted Skills (Phase B/C)",
              "Manage Question Bank (Phase B/C)",
              "Export Anonymized Cohort Report (Phase C)",
            ].map((label) => (
              <div
                key={label}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8F7FC] px-3 py-2.5 text-[#475569]"
              >
                {label}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
