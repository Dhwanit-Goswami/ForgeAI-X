import { useState } from "react";
import { Bell, ChevronDown, LogOut, Menu, Search, User as UserIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { getInitials } from "../../utils/format";

interface HeaderProps {
  onOpenMobileMenu: () => void;
  searchPlaceholder: string;
}

export function Header({ onOpenMobileMenu, searchPlaceholder }: HeaderProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const initials = getInitials(user?.full_name || "PlacementReady");
  const roleSubtitle =
    user?.role === "admin" ? "University Administration" : "Student Account";

  const handleLogout = async () => {
    setShowUserMenu(false);
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="rounded-lg border border-[#E2E8F0] p-2 text-[#475569] hover:bg-[#F8FAFC] lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Search */}
        <div className="relative hidden w-full max-w-md sm:block">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-1.5 pr-14 pl-9 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#6D28D9] focus:bg-white focus:outline-none"
          />
          <kbd className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded bg-[#F3E8FF] px-1.5 py-0.5 text-[10px] font-semibold text-[#6D28D9]">
            Ctrl K
          </kbd>
        </div>
      </div>

      {/* Right Utilities: Notifications & User Profile Menu */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications((v) => !v);
              setShowUserMenu(false);
            }}
            aria-label="Notifications"
            className="relative rounded-lg border border-[#E2E8F0] p-2 text-[#475569] hover:bg-[#F8FAFC]"
          >
            <Bell className="h-4 w-4" />
            <span
              aria-hidden="true"
              className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#E11D48]"
            />
          </button>

          {showNotifications && (
            <div
              role="region"
              aria-label="Notification centre"
              className="pr-card absolute right-0 mt-2 w-72 p-3 text-sm"
            >
              <p className="font-semibold text-[#0F172A]">Notifications</p>
              <p className="mt-1 text-xs text-[#64748B]">
                No new notifications. System alerts will appear here once notification services are connected.
              </p>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowUserMenu((v) => !v);
              setShowNotifications(false);
            }}
            aria-expanded={showUserMenu}
            aria-label="User profile menu"
            className="flex items-center gap-2.5 rounded-lg px-2 py-1 hover:bg-[#F8FAFC]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6D28D9] text-xs font-bold text-white">
              {initials}
            </span>
            <div className="hidden text-left md:block">
              <p className="text-xs font-semibold text-[#0F172A]">
                {user?.full_name || "Authenticated User"}
              </p>
              <p className="text-[11px] text-[#64748B]">{roleSubtitle}</p>
            </div>
            <ChevronDown className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
          </button>

          {showUserMenu && (
            <div
              role="menu"
              className="pr-card absolute right-0 mt-2 w-52 py-1.5 text-sm"
            >
              <div className="border-b border-[#E2E8F0] px-3 py-2">
                <p className="truncate text-xs font-semibold text-[#0F172A]">{user?.full_name}</p>
                <p className="truncate text-[11px] text-[#64748B]">{user?.email}</p>
              </div>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setShowUserMenu(false);
                  navigate(user?.role === "admin" ? "/admin/settings" : "/student/profile");
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-[#0F172A] hover:bg-[#F5F3FF]"
              >
                <UserIcon className="h-3.5 w-3.5 text-[#6D28D9]" />
                <span>{user?.role === "admin" ? "Admin Settings" : "My Profile"}</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-[#B91C1C] hover:bg-[#FEF2F2]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
