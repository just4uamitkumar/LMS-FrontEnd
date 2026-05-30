"use main";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: Array<"student" | "instructor" | "admin" | "super_admin">;
}

export const RoleGuard: React.FC<RoleGuardProps> = ({ children, allowedRoles }) => {
  const router = useRouter();
  const { user, isAuthenticated } = useSelector((state: any) => state.auth);

  useEffect(() => {
    // If the authentication state finishes resolving and the user isn't logged in
    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    // Check if the current user profile possesses structural permission for this route
    if (user && !allowedRoles.includes(user.role)) {
      // Clean cross-route fallback matching rules
      if (user.role === "instructor") {
        router.replace("/instructor/dashboard");
      } else if (user.role === "admin" || user.role === "super_admin") {
        router.replace("/admin/dashboard");
      } else {
        router.replace("/dashboard");
      }
    }
  }, [isAuthenticated, user, allowedRoles, router]);

  // Loading skeleton state fallback while route transitions match state bounds
  if (!isAuthenticated || (user && !allowedRoles.includes(user.role))) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  return <>{children}</>;
};