import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown, ChevronRight, X } from "lucide-react";
import type { NavItem } from "./navigation";
import { cn } from "../../utils/format";

interface SidebarProps {
  items: NavItem[];
  portalLabel: "Student Portal" | "Admin Portal";
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ items, portalLabel, isOpenMobile, onCloseMobile }: SidebarProps) {
  const location = useLocation();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const appVersion = import.meta.env.VITE_APP_VERSION || "v2.4";

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const navContent = (
    <aside
      aria-label={`${portalLabel} navigation`}
      className="pr-sidebar-gradient relative flex h-full w-64 flex-col justify-between overflow-y-auto px-3 py-5 text-white select-none"
    >
      <div>
        {/* Ganpat University + PlacementReady Branding */}
        <div className="mb-6 px-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E11D48] text-xs font-extrabold tracking-tight text-white shadow-sm">
                GU
              </div>
              <div className="leading-tight">
                <p className="text-xs font-bold tracking-wide text-white">Ganpat University</p>
                <p className="text-[10px] text-purple-200/80">{portalLabel}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="rounded-md p-1 text-purple-200 hover:bg-white/10 lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] text-xs font-extrabold text-white">
              P
            </span>
            <span className="text-sm font-semibold tracking-tight text-white">PlacementReady</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isChildActive = Boolean(
              item.children?.some((child) => location.pathname === child.to)
            );
            const isActive = location.pathname === item.to || isChildActive;
            const isExpanded = expandedIds[item.id] ?? isChildActive;

            return (
              <div key={item.id}>
                {hasChildren ? (
                  <button
                    type="button"
                    onClick={() => toggleExpand(item.id)}
                    aria-expanded={isExpanded}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors",
                      isActive
                        ? "bg-[#6D28D9] text-white shadow-sm"
                        : "text-purple-100/85 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                ) : (
                  <NavLink
                    to={item.to}
                    onClick={onCloseMobile}
                    className={({ isActive: routeActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors",
                        routeActive
                          ? "bg-[#6D28D9] text-white shadow-sm"
                          : "text-purple-100/85 hover:bg-white/10 hover:text-white"
                      )
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                )}

                {hasChildren && isExpanded && item.children && (
                  <div className="mt-1 ml-4 space-y-0.5 border-l border-purple-400/25 pl-3">
                    {item.children.map((sub) => (
                      <NavLink
                        key={sub.to}
                        to={sub.to}
                        onClick={onCloseMobile}
                        className={({ isActive: subActive }) =>
                          cn(
                            "block rounded-md px-2.5 py-1.5 text-xs transition-colors",
                            subActive
                              ? "bg-[#7C3AED]/35 font-semibold text-white"
                              : "text-purple-200/80 hover:bg-white/10 hover:text-white"
                          )
                        }
                      >
                        {sub.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Subtle footer version tag */}
      <div className="mt-6 border-t border-white/10 px-3 pt-3 text-[11px] text-purple-200/60">
        {appVersion}
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <div className="hidden h-screen shrink-0 lg:sticky lg:top-0 lg:block">{navContent}</div>

      {/* Mobile slide-over drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60"
            aria-hidden="true"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{navContent}</div>
        </div>
      )}
    </>
  );
}
