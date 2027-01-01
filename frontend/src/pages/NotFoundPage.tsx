import { Link } from "react-router-dom";
import { FileQuestion } from "lucide-react";
import { Button } from "../components/ui/Button";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F7FC] p-6">
      <div className="pr-card max-w-md p-10 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E8FF] text-[#6D28D9]">
          <FileQuestion className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">404 Not Found</p>
        <h1 className="mt-1 text-2xl font-bold text-[#0F172A]">Page Not Found</h1>
        <p className="mt-2 text-sm text-[#64748B]">
          The requested PlacementReady page does not exist or has been moved.
        </p>
        <div className="mt-6 flex justify-center">
          <Link to="/login">
            <Button size="sm">Back to Sign In</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
