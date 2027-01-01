import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { AuthContext, type AuthContextValue } from "../context/authContextValue";
import { LoginPage } from "../pages/auth/LoginPage";
import { RegisterPage } from "../pages/auth/RegisterPage";
import { AdminLoginPage } from "../pages/auth/AdminLoginPage";
import {
  AlertBanner,
  EmptyState,
  ErrorState,
  LoadingState,
  PermissionDeniedState,
} from "../components/ui/StateBoundary";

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

describe("Common UI States", () => {
  it("renders Loading, Empty, Error, PermissionDenied, and Success banner states", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    const onAction = vi.fn();

    render(
      <div>
        <LoadingState message="Loading foundation..." />
        <EmptyState
          title="No assessments"
          description="No tests assigned yet."
          actionLabel="Refresh"
          onAction={onAction}
        />
        <ErrorState message="Server unavailable." onRetry={onRetry} />
        <PermissionDeniedState />
        <AlertBanner tone="success" message="Profile saved." />
      </div>
    );

    expect(screen.getByText("Loading foundation...")).toBeInTheDocument();
    expect(screen.getByText("No assessments")).toBeInTheDocument();
    expect(screen.getByText("Server unavailable.")).toBeInTheDocument();
    expect(screen.getByText("403 Forbidden")).toBeInTheDocument();
    expect(screen.getByText("Profile saved.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Refresh" }));
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe("Authentication Form Validation", () => {
  it("validates email and password on Student LoginPage before calling API", async () => {
    const user = userEvent.setup();
    const loginMock = vi.fn();

    render(
      <MemoryRouter>
        <AuthContext.Provider value={makeAuthValue({ login: loginMock })}>
          <LoginPage />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    await user.click(screen.getByRole("button", { name: "Sign In" }));
    expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByText("Password is required.")).toBeInTheDocument();
    expect(loginMock).not.toHaveBeenCalled();
  });

  it("validates full name, email, password length, and confirmation on RegisterPage", async () => {
    const user = userEvent.setup();
    const registerMock = vi.fn();

    render(
      <MemoryRouter>
        <AuthContext.Provider value={makeAuthValue({ registerStudent: registerMock })}>
          <RegisterPage />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText("Full Name"), "A");
    await user.type(screen.getByLabelText("Email Address"), "bad-email");
    await user.type(screen.getByLabelText("Password"), "short");
    await user.type(screen.getByLabelText("Confirm Password"), "mismatch");
    await user.click(screen.getByRole("button", { name: "Create Student Account" }));

    expect(screen.getByText("Full name must be at least 2 characters.")).toBeInTheDocument();
    expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByText("Password must be at least 8 characters long.")).toBeInTheDocument();
    expect(screen.getByText("Passwords do not match.")).toBeInTheDocument();
    expect(registerMock).not.toHaveBeenCalled();
  });

  it("renders AdminLoginPage without any public admin registration link", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={makeAuthValue()}>
          <AdminLoginPage />
        </AuthContext.Provider>
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Admin Sign In" })).toBeInTheDocument();
    expect(screen.queryByText(/Create Admin Account/i)).not.toBeInTheDocument();
  });
});
