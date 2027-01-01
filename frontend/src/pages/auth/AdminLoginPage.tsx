import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { extractApiErrorMessage } from "../../api/client";
import { AuthShell } from "./AuthShell";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { AlertBanner } from "../../components/ui/StateBoundary";

export function AdminLoginPage() {
  const { login, logout } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const errors: { email?: string; password?: string } = {};
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Please enter a valid institutional email.";
    }
    if (!password) {
      errors.password = "Password is required.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const user = await login({ email: email.trim(), password });
      if (user.role !== "admin") {
        await logout();
        setSubmitError("This login is restricted to provisioned Admin accounts.");
        return;
      }
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setSubmitError(extractApiErrorMessage(err, "Invalid email or password."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      badge="Admin Portal"
      title="Admin Sign In"
      subtitle="Authorized placement-cell and university staff access only."
      footer={
        <div className="space-y-2 text-xs text-[#64748B]">
          <p>Admin accounts are provisioned via trusted backend CLI — no public sign-up.</p>
          <p>
            Student?{" "}
            <Link to="/login" className="font-semibold text-[#6D28D9] hover:underline">
              Go to Student Login
            </Link>
          </p>
        </div>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {submitError && <AlertBanner tone="error" message={submitError} />}

        <Input
          label="Admin Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="admin@ganpatuniversity.ac.in"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
          leftIcon={<Mail className="h-4 w-4" />}
        />

        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter admin password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          leftIcon={<Lock className="h-4 w-4" />}
        />

        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Sign In to Admin Portal
        </Button>
      </form>
    </AuthShell>
  );
}
