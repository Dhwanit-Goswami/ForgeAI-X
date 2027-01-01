import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { UserRole } from "../types/auth";
import { Button } from "../components/ui/Button";
import { PermissionDeniedState } from "../components/ui/StateBoundary";

/**
 * UX-only route guard. Backend RBAC (`require_role`) remains the security boundary.
 */
export function RoleGuard({ allowedRole }: { allowedRole: UserRole }) {
  const { user } = useAuth();

  if (!user || user.role !== allowedRole) {
    const fallbackRoute = user?.role === "admin" ? "/admin/dashboard" : "/student/dashboard";
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-6">
        <PermissionDeniedState
          message={`This section requires ${allowedRole} privileges. Your account does not have access.`}
          action={
            <Link to={fallbackRoute}>
              <Button variant="primary" size="sm">
                Return to my dashboard
              </Button>
            </Link>
          }
        />
      </div>
    );
  }

  return <Outlet />;
}
