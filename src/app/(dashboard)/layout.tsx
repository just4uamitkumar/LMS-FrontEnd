"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { isAuthenticated, user } = useSelector((state: any) => state.auth);

  useEffect(() => {
    // Rigid global gatekeeping rule targeting the entire dashboard folder route stack
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  // Prevent UI flash execution patterns before hydration finishes verifying credentials
  if (!isAuthenticated || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Sticky Responsive Header */}
      <Navbar />

      <div className="flex">
        {/* Persistent Dynamic Sidebar Layout */}
        <Sidebar />

        {/* Dynamic Nested Content Stage */}
        <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8 mt-16 lg:pl-64 transition-all duration-300">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}