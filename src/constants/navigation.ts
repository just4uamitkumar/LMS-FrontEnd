import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const ROLE_NAVIGATION: Record<
  "STUDENT" | "INSTRUCTOR" | "ADMIN" | "SUPER_ADMIN",
  NavItem[]
> = {
  STUDENT: [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "My Enrollments", href: "/courses/enrolled", icon: GraduationCap },
    { label: "Browse Catalog", href: "/courses", icon: BookOpen },
    { label: "Account Settings", href: "/profile/settings", icon: Settings },
  ],
  INSTRUCTOR: [
    {
      label: "Instructor Hub",
      href: "/instructor/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Curriculum Manager",
      href: "/instructor/courses",
      icon: BookOpen,
    },
    { label: "Student Roster", href: "/instructor/students", icon: Users },
    { label: "Profile Settings", href: "/profile/settings", icon: Settings },
  ],
  ADMIN: [
    { label: "System Console", href: "/admin/dashboard", icon: ShieldCheck },
    { label: "Global Users Base", href: "/admin/users", icon: Users },
    { label: "Course Quality Audit", href: "/admin/courses", icon: BookOpen },
    {
      label: "Core Global Configurations",
      href: "/admin/settings",
      icon: Settings,
    },
  ],
  SUPER_ADMIN: [
    { label: "Super Admin Console", href: "/super-admin/dashboard", icon: ShieldCheck },
    { label: "System-wide User Management", href: "/super-admin/users", icon: Users },
    { label: "Enterprise Course Catalog", href: "/super-admin/courses", icon: BookOpen },
    {
      label: "Organization-wide Settings",
      href: "/super-admin/settings",
      icon: Settings,
    },
  ],
};
