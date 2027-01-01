import { PageHeader } from "../components/ui/PageHeader";
import { EmptyState } from "../components/ui/StateBoundary";
import { StatusBadge } from "../components/ui/StatusBadge";

interface PortalModulePlaceholderPageProps {
  title: string;
  phase: string;
  description: string;
}

export function PortalModulePlaceholderPage({
  title,
  phase,
  description,
}: PortalModulePlaceholderPageProps) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        subtitle={description}
        actions={<StatusBadge tone="purple">{phase}</StatusBadge>}
      />
      <EmptyState
        title={`${title} — Scheduled for ${phase}`}
        description="This route is registered in the Phase A5.2 navigation shell. Full functionality and backend API integration will be implemented in its scheduled delivery phase."
      />
    </div>
  );
}
