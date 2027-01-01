import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { ADMIN_NAVIGATION, STUDENT_NAVIGATION } from "./navigation";

interface PortalLayoutProps {
  portal: "student" | "admin";
}

export function PortalLayout({ portal }: PortalLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isAdmin = portal === "admin";
  const navItems = isAdmin ? ADMIN_NAVIGATION : STUDENT_NAVIGATION;
  const portalLabel = isAdmin ? "Admin Portal" : "Student Portal";
  const searchPlaceholder = isAdmin
    ? "Search for students, assessments, placements or reports..."
    : "Search for assessments, jobs, courses and more...";

  return (
    <div className="flex min-h-screen bg-[#F8F7FC]">
      <Sidebar
        items={navItems}
        portalLabel={portalLabel}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          searchPlaceholder={searchPlaceholder}
        />
        <main className="flex-1 p-4 sm:p-6">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
