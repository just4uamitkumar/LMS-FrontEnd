"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils/cn";
import { ROLE_NAVIGATION } from "@/constants/navigation";
import { X } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  role: "STUDENT" | "INSTRUCTOR" | "ADMIN" | "SUPER_ADMIN";
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, role }) => {
  const pathname = usePathname();
  const currentNavigationList = ROLE_NAVIGATION[role];

  return (
    <>
      {/* Background overlay covering structural elements on responsive layout scales */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-surface-900/40 backdrop-blur-xs transition-opacity md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed top-16 bottom-0 left-0 z-40 w-64 border-r border-gray-200 bg-white transition-transform duration-300 ease-in-out md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col justify-between px-3 py-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between px-2 md:hidden">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Workspace Tools
              </span>
              <button 
                onClick={onClose}
                className="rounded-md p-1 hover:bg-surface-100 text-gray-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-2 pb-2 hidden md:block">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">
                {role} Console Terminal
              </span>
            </div>

            <nav className="space-y-1">
              {currentNavigationList.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all group",
                      isActive
                        ? "bg-brand-50 text-brand-700 font-semibold"
                        : "text-surface-800 hover:bg-surface-50 hover:text-surface-900"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-5 w-5 shrink-0 transition-colors",
                        isActive ? "text-brand-600" : "text-gray-400 group-hover:text-surface-900"
                      )}
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="border-t border-gray-200 pt-4 px-2">
            <div className="rounded-lg bg-surface-50 p-3 text-center">
              <p className="text-xs font-medium text-surface-800">
                System Connected Secure Node
              </p>
              <div className="mt-1.5 flex items-center justify-center gap-1.5 text-xs text-green-600 font-semibold">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Operational
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};