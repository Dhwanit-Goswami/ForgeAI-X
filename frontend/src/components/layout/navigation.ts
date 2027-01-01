import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  GraduationCap,
  Home,
  LayoutDashboard,
  PieChart,
  Settings,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";

export interface NavSubItem {
  label: string;
  to: string;
}

export interface NavItem {
  id: string;
  label: string;
  to: string;
  icon: LucideIcon;
  children?: NavSubItem[];
}

export const STUDENT_NAVIGATION: NavItem[] = [
  { id: "student-dashboard", label: "Dashboard", to: "/student/dashboard", icon: Home },
  {
    id: "student-assessments",
    label: "Assessments & Interview Prep",
    to: "/student/assessments",
    icon: ClipboardCheck,
    children: [
      { label: "Assessments", to: "/student/assessments" },
      { label: "Coding Practice", to: "/student/coding-practice" },
      { label: "Mock Interviews", to: "/student/mock-interviews" },
      { label: "Interview Resources", to: "/student/interview-resources" },
    ],
  },
  {
    id: "student-skills",
    label: "Skills & Career Insights",
    to: "/student/skills",
    icon: BarChart3,
    children: [
      { label: "My Skills", to: "/student/skills" },
      { label: "Alumni & Placement Insights", to: "/student/alumni-insights" },
    ],
  },
  {
    id: "student-learning",
    label: "Learning Centre",
    to: "/student/learning-roadmap",
    icon: BookOpen,
    children: [
      { label: "Learning Roadmap", to: "/student/learning-roadmap" },
      { label: "My Courses", to: "/student/courses" },
      { label: "Certificates", to: "/student/certificates" },
    ],
  },
  {
    id: "student-career",
    label: "Career Hub",
    to: "/student/opportunities",
    icon: Briefcase,
    children: [
      { label: "Opportunities", to: "/student/opportunities" },
      { label: "Resume & ATS Scanner", to: "/student/resume-scanner" },
    ],
  },
  { id: "student-ai", label: "AI Assistant", to: "/student/ai-assistant", icon: Sparkles },
  {
    id: "student-loans",
    label: "Higher Studies & Loans",
    to: "/student/higher-studies",
    icon: GraduationCap,
  },
  {
    id: "student-profile",
    label: "Profile & Settings",
    to: "/student/profile",
    icon: UserCheck,
    children: [
      { label: "My Profile", to: "/student/profile" },
      { label: "Settings", to: "/student/settings" },
    ],
  },
];

export const ADMIN_NAVIGATION: NavItem[] = [
  { id: "admin-dashboard", label: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard },
  {
    id: "admin-students",
    label: "Student Management",
    to: "/admin/students",
    icon: Users,
    children: [
      { label: "All Students", to: "/admin/students" },
      { label: "Import / Bulk Upload", to: "/admin/students/import" },
    ],
  },
  {
    id: "admin-assessments",
    label: "Assessment & Skill Analytics",
    to: "/admin/assessments",
    icon: BarChart3,
    children: [
      { label: "Assessment Management", to: "/admin/assessments" },
      { label: "Skill Analytics", to: "/admin/skill-analytics" },
    ],
  },
  {
    id: "admin-placements",
    label: "Placement Management",
    to: "/admin/placements",
    icon: Briefcase,
  },
  {
    id: "admin-learning",
    label: "Learning & Content",
    to: "/admin/learning",
    icon: BookOpen,
  },
  {
    id: "admin-reports",
    label: "Reports & Analytics",
    to: "/admin/reports",
    icon: PieChart,
  },
  {
    id: "admin-settings",
    label: "Settings",
    to: "/admin/settings",
    icon: Settings,
    children: [
      { label: "General Settings", to: "/admin/settings" },
      { label: "User & Roles", to: "/admin/settings/roles" },
      { label: "Department & Programs", to: "/admin/settings/departments" },
      { label: "Integrations", to: "/admin/settings/integrations" },
      { label: "System Logs", to: "/admin/settings/logs" },
    ],
  },
];
