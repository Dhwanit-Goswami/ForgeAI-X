import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./hooks/useAuth";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { RoleGuard } from "./routes/RoleGuard";
import { PortalLayout } from "./components/layout/PortalLayout";
import { LoginPage } from "./pages/auth/LoginPage";
import { RegisterPage } from "./pages/auth/RegisterPage";
import { AdminLoginPage } from "./pages/auth/AdminLoginPage";
import { StudentDashboardPage } from "./pages/student/StudentDashboardPage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { PortalModulePlaceholderPage } from "./pages/PortalModulePlaceholderPage";
import { NotFoundPage } from "./pages/NotFoundPage";

function RootRedirect() {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }
  return (
    <Navigate
      to={user.role === "admin" ? "/admin/dashboard" : "/student/dashboard"}
      replace
    />
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />

      {/* Student Portal Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<RoleGuard allowedRole="student" />}>
          <Route path="/student" element={<PortalLayout portal="student" />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboardPage />} />
            <Route
              path="assessments"
              element={
                <PortalModulePlaceholderPage
                  title="Assessments"
                  phase="Phase B (MVP Core)"
                  description="Topic-based MCQ skill assessments with explanations."
                />
              }
            />
            <Route
              path="coding-practice"
              element={
                <PortalModulePlaceholderPage
                  title="Coding Practice"
                  phase="Phase F (Phase 2)"
                  description="Role-relevant coding practice problems."
                />
              }
            />
            <Route
              path="mock-interviews"
              element={
                <PortalModulePlaceholderPage
                  title="AI Mock Interviews"
                  phase="Phase F (Phase 2)"
                  description="Rubric-based technical and HR interview practice."
                />
              }
            />
            <Route
              path="interview-resources"
              element={
                <PortalModulePlaceholderPage
                  title="Interview Resources"
                  phase="Phase F (Phase 2)"
                  description="Curated interview preparation guides."
                />
              }
            />
            <Route
              path="skills"
              element={
                <PortalModulePlaceholderPage
                  title="My Skills & Gap Report"
                  phase="Phase B (MVP Core)"
                  description="Self-ratings, verified proficiency, assessment coverage, and skill gaps."
                />
              }
            />
            <Route
              path="alumni-insights"
              element={
                <PortalModulePlaceholderPage
                  title="Alumni & Placement Insights"
                  phase="Phase F (Phase 3)"
                  description="Verified batch-level placement patterns and alumni stories."
                />
              }
            />
            <Route
              path="learning-roadmap"
              element={
                <PortalModulePlaceholderPage
                  title="Learning Roadmap"
                  phase="Phase B (MVP Core)"
                  description="Weight-prioritized learning plan grounded in verified gaps."
                />
              }
            />
            <Route
              path="courses"
              element={
                <PortalModulePlaceholderPage
                  title="My Courses"
                  phase="Phase F (Phase 3)"
                  description="Enrolled courses and learning progress."
                />
              }
            />
            <Route
              path="certificates"
              element={
                <PortalModulePlaceholderPage
                  title="Certificates & Achievements"
                  phase="Phase F (Phase 3)"
                  description="Earned certificates and learning milestones."
                />
              }
            />
            <Route
              path="opportunities"
              element={
                <PortalModulePlaceholderPage
                  title="Opportunities"
                  phase="Phase F (Phase 2)"
                  description="Campus drives, internships, and job opportunities."
                />
              }
            />
            <Route
              path="resume-scanner"
              element={
                <PortalModulePlaceholderPage
                  title="Resume Builder & ATS Scanner"
                  phase="Phase F (Phase 2)"
                  description="ATS-style compatibility check against job descriptions."
                />
              }
            />
            <Route
              path="ai-assistant"
              element={
                <PortalModulePlaceholderPage
                  title="AI Assistant"
                  phase="Phase F (Phase 2)"
                  description="Grounded study and career guidance."
                />
              }
            />
            <Route
              path="higher-studies"
              element={
                <PortalModulePlaceholderPage
                  title="Higher Studies & Education Loans"
                  phase="Phase F (Optional)"
                  description="Higher studies info and indicative EMI estimator (not financial advice)."
                />
              }
            />
            <Route
              path="profile"
              element={
                <PortalModulePlaceholderPage
                  title="My Profile"
                  phase="Phase B (MVP Core)"
                  description="Target role selection, academics, projects, and courses."
                />
              }
            />
            <Route
              path="settings"
              element={
                <PortalModulePlaceholderPage
                  title="Settings"
                  phase="Phase B (MVP Core)"
                  description="Account, security, notifications, and privacy controls."
                />
              }
            />
          </Route>
        </Route>

        {/* Admin Portal Routes */}
        <Route element={<RoleGuard allowedRole="admin" />}>
          <Route path="/admin" element={<PortalLayout portal="admin" />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route
              path="students"
              element={
                <PortalModulePlaceholderPage
                  title="Student Management"
                  phase="Phase C (Admin Operations)"
                  description="Student directory, filters, and record management."
                />
              }
            />
            <Route
              path="students/import"
              element={
                <PortalModulePlaceholderPage
                  title="Bulk Student Import"
                  phase="Phase C (Admin Operations)"
                  description="Validated bulk upload with downloadable error summaries."
                />
              }
            />
            <Route
              path="assessments"
              element={
                <PortalModulePlaceholderPage
                  title="Assessment Management"
                  phase="Phase C (Admin Operations)"
                  description="Question bank, review, and assessment publishing."
                />
              }
            />
            <Route
              path="skill-analytics"
              element={
                <PortalModulePlaceholderPage
                  title="Skill Analytics & Gap Management"
                  phase="Phase B / C (MVP)"
                  description="JD skill extraction review, demand weights, and anonymized cohort gaps."
                />
              }
            />
            <Route
              path="placements"
              element={
                <PortalModulePlaceholderPage
                  title="Placement Management"
                  phase="Phase C (JDs) / Phase F (Drives)"
                  description="Curated JD uploads (~90 JDs) and placement drive workflows."
                />
              }
            />
            <Route
              path="learning"
              element={
                <PortalModulePlaceholderPage
                  title="Learning & Content Management"
                  phase="Phase C (Admin Operations)"
                  description="Curated resource catalogue and learning plan assignments."
                />
              }
            />
            <Route
              path="reports"
              element={
                <PortalModulePlaceholderPage
                  title="Reports & Analytics"
                  phase="Phase C (Admin Operations)"
                  description="Anonymized institutional reports and permission-checked exports."
                />
              }
            />
            <Route
              path="settings"
              element={
                <PortalModulePlaceholderPage
                  title="General Settings"
                  phase="Phase C (Admin Operations)"
                  description="Platform preferences and retention controls."
                />
              }
            />
            <Route
              path="settings/roles"
              element={
                <PortalModulePlaceholderPage
                  title="User & Roles Management"
                  phase="Phase C (Admin Operations)"
                  description="Admin user directory and role permissions."
                />
              }
            />
            <Route
              path="settings/departments"
              element={
                <PortalModulePlaceholderPage
                  title="Department & Programs"
                  phase="Phase C (Admin Operations)"
                  description="Academic departments and degree programmes."
                />
              }
            />
            <Route
              path="settings/integrations"
              element={
                <PortalModulePlaceholderPage
                  title="Integrations Management"
                  phase="Phase F (Phase 3)"
                  description="External service connectors after API and privacy review."
                />
              }
            />
            <Route
              path="settings/logs"
              element={
                <PortalModulePlaceholderPage
                  title="System Logs"
                  phase="Phase C (Admin Operations)"
                  description="Searchable audit trail for sensitive platform actions."
                />
              }
            />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
