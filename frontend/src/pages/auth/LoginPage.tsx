import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { extractApiErrorMessage } from "../../api/client";
import { AuthShell } from "./AuthShell";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { AlertBanner } from "../../components/ui/StateBoundary";

export function LoginPage() {
  const { login } = useAuth();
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
      errors.email = "Please enter a valid email address.";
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
      navigate(user.role === "admin" ? "/admin/dashboard" : "/student/dashboard", {
        replace: true,
      });
    } catch (err) {
      setSubmitError(extractApiErrorMessage(err, "Invalid email or password."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      badge="Student Portal"
      title="Sign In"
      subtitle="Access your PlacementReady dashboard, assessments, and roadmap."
      footer={
        <div className="space-y-2 text-xs text-[#64748B]">
          <p>
            New student?{" "}
            <Link to="/register" className="font-semibold text-[#6D28D9] hover:underline">
              Create a student account
            </Link>
          </p>
          <p>
            University staff?{" "}
            <Link to="/admin/login" className="font-semibold text-[#6D28D9] hover:underline">
              Sign in to Admin Portal
            </Link>
          </p>
        </div>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {submitError && <AlertBanner tone="error" message={submitError} />}

        <Input
          label="Email Address"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="student@ganpatuniversity.ac.in"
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
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          leftIcon={<Lock className="h-4 w-4" />}
        />

        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Sign In
        </Button>
      </form>
    </AuthShell>
  );
}
