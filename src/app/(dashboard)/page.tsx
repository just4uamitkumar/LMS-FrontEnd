"use client";

import { useSelector } from "react-redux";
import { BookOpen, GraduationCap, Users, Video } from "lucide-react";

export default function DashboardIndexPage() {
  const { user } = useSelector((state: any) => state.auth);

  // Fallback greeting if parsing delay blocks initial evaluation bounds
  const userRoleDisplay = user?.role ? user.role.toUpperCase().replace("_", " ") : "STUDENT";
  const userNameDisplay = user?.name || "User";

  return (
    <div className="space-y-6">
      {/* Enterprise Status Banner Header */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Welcome back, {userNameDisplay}! 👋
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Here is a snapshot overview of your production-grade learning system hub.
            </p>
          </div>
          <span className="inline-flex max-w-fit items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400 border border-indigo-200/30">
            {userRoleDisplay} WORKSPACE
          </span>
        </div>
      </div>

      {/* Shared Atomic Metric Quick-Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Active Courses</span>
            <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">12</span>
            <p className="mt-1 text-xs text-emerald-600 font-medium">+2 updated this week</p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Hours</span>
            <Video className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">48.5h</span>
            <p className="mt-1 text-xs text-slate-500">Across all active modules</p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Certificates Earned</span>
            <GraduationCap className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">3</span>
            <p className="mt-1 text-xs text-emerald-600 font-medium">1 pending validation</p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Community Threads</span>
            <Users className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-bold text-slate-900 dark:text-white">18</span>
            <p className="mt-1 text-xs text-indigo-600 dark:text-indigo-400 font-medium">4 active replies today</p>
          </div>
        </div>
      </div>

      {/* Dynamic Role-Aware Workspace View Fallbacks */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Your Operational Pipeline Feed</h2>
        <div className="flex min-h-[180px] items-center justify-center rounded-lg border border-dashed border-slate-300 dark:border-slate-800 p-4 text-center">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">No recent anomalies detected</p>
            <p className="text-xs text-slate-400">Your core data models are streaming safely into the system framework layout views.</p>
          </div>
        </div>
      </div>
    </div>
  );
}