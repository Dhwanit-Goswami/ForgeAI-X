import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { AuthContext, type AuthContextValue } from "../context/authContextValue";
import { AppRoutes } from "../App";
import { Sidebar } from "../components/layout/Sidebar";
import { ADMIN_NAVIGATION, STUDENT_NAVIGATION } from "../components/layout/navigation";
import type { UserPublic } from "../types/auth";

// Recharts ResponsiveContainer relies on ResizeObserver in jsdom
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = ResizeObserverMock;

const STUDENT_USER: UserPublic = {
  id: "student-1",
  full_name: "Dhwanit Goswami",
  email: "dhwanit@ganpatuniversity.ac.in",
  role: "student",
  status: "active",
  created_at: "2026-12-30T10:00:00Z",
  updated_at: "2026-12-30T10:00:00Z",
};

const ADMIN_USER: UserPublic = {
  id: "admin-1",
  full_name: "Placement Admin",
  email: "admin@ganpatuniversity.ac.in",
  role: "admin",
  status: "active",
  created_at: "2026-12-30T10:00:00Z",
  updated_at: "2026-12-30T10:00:00Z",
};

function makeAuthValue(overrides: Partial<AuthContextValue> = {}): AuthContextValue {
  return {
    user: null,
    isAuthenticated: false,
    isInitializing: false,
    login: vi.fn(),
    registerStudent: vi.fn(),
    logout: vi.fn(),
    logoutAll: vi.fn(),
    ...overrides,
  };
}

describe("Application Routing, Layout & RBAC Guards", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirects unauthenticated user from /student/dashboard to /login", () => {
    render(
      <MemoryRouter initialEntries={["/student/dashboard"]}>
        <AuthContext.Provider value={makeAuthValue()}>
          <AppRoutes />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Sign In" })).toBeInTheDocument();
  });

  it("renders Student Dashboard and student sidebar for authenticated student", () => {
    render(
      <MemoryRouter initialEntries={["/student/dashboard"]}>
        <AuthContext.Provider value={makeAuthValue({ user: STUDENT_USER, isAuthenticated: true })}>
          <AppRoutes />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Welcome, Dhwanit" })).toBeInTheDocument();
    expect(screen.getByText("Student Portal")).toBeInTheDocument();
    expect(screen.getByText("Career Hub")).toBeInTheDocument();
    expect(screen.queryByText("Student Management")).not.toBeInTheDocument();
  });

  it("blocks student from /admin/dashboard with 403 Permission Denied", () => {
    render(
      <MemoryRouter initialEntries={["/admin/dashboard"]}>
        <AuthContext.Provider value={makeAuthValue({ user: STUDENT_USER, isAuthenticated: true })}>
          <AppRoutes />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByText("403 Forbidden")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Permission Denied" })).toBeInTheDocument();
  });

  it("renders Admin Dashboard and admin sidebar for authenticated admin", () => {
    render(
      <MemoryRouter initialEntries={["/admin/dashboard"]}>
        <AuthContext.Provider value={makeAuthValue({ user: ADMIN_USER, isAuthenticated: true })}>
          <AppRoutes />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Admin Dashboard" })).toBeInTheDocument();
    expect(screen.getByText("Admin Portal")).toBeInTheDocument();
    expect(screen.getByText("Student Management")).toBeInTheDocument();
  });

  it("renders 404 Not Found page for unknown routes", () => {
    render(
      <MemoryRouter initialEntries={["/unknown-route-xyz"]}>
        <AuthContext.Provider value={makeAuthValue()}>
          <AppRoutes />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByText("404 Not Found")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Page Not Found" })).toBeInTheDocument();
  });

  it("separates Student and Admin sidebar navigation and expands sub-menus", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/student/dashboard"]}>
        <Sidebar
          items={STUDENT_NAVIGATION}
          portalLabel="Student Portal"
          isOpenMobile={false}
          onCloseMobile={vi.fn()}
        />
      </MemoryRouter>
    );

    expect(screen.getByText("Ganpat University")).toBeInTheDocument();
    expect(screen.getByText("PlacementReady")).toBeInTheDocument();

    const expandBtn = screen.getByRole("button", { name: /Skills & Career Insights/i });
    await user.click(expandBtn);
    expect(screen.getByRole("link", { name: "My Skills" })).toBeInTheDocument();
    expect(ADMIN_NAVIGATION.some((item) => item.label === "Reports & Analytics")).toBe(true);
  });
});
