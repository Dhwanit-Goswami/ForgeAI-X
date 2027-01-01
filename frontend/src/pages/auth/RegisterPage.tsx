import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, User as UserIcon } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { extractApiErrorMessage } from "../../api/client";
import { AuthShell } from "./AuthShell";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { AlertBanner } from "../../components/ui/StateBoundary";

export function RegisterPage() {
  const { registerStudent } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const errors: typeof fieldErrors = {};
    if (fullName.trim().length < 2) {
      errors.fullName = "Full name must be at least 2 characters.";
    }
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }
    if (password.length < 8) {
      errors.password = "Password must be at least 8 characters long.";
    }
    if (confirmPassword !== password) {
      errors.confirmPassword = "Passwords do not match.";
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
      await registerStudent({
        full_name: fullName.trim(),
        email: email.trim(),
        password,
      });
      navigate("/student/dashboard", { replace: true });
    } catch (err) {
      setSubmitError(extractApiErrorMessage(err, "Unable to complete registration."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      badge="Student Registration"
      title="Create Account"
      subtitle="Register as a student to track skills, take assessments, and build your roadmap."
      footer={
        <p className="text-xs text-[#64748B]">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-[#6D28D9] hover:underline">
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {submitError && <AlertBanner tone="error" message={submitError} />}

        <Input
          label="Full Name"
          name="full_name"
          type="text"
          autoComplete="name"
          placeholder="Dhwanit Goswami"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={fieldErrors.fullName}
          leftIcon={<UserIcon className="h-4 w-4" />}
        />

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
          autoComplete="new-password"
          placeholder="Minimum 8 characters"
          hint="Use at least 8 characters. Passwords are hashed with Argon2id."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          leftIcon={<Lock className="h-4 w-4" />}
        />

        <Input
          label="Confirm Password"
          name="confirm_password"
          type="password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={fieldErrors.confirmPassword}
          leftIcon={<Lock className="h-4 w-4" />}
        />

        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Create Student Account
        </Button>
      </form>
    </AuthShell>
  );
}
