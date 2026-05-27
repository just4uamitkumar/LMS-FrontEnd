"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, Menu, User, LogOut } from "lucide-react";

interface NavbarProps {
  onMenuToggle?: () => void;
  isAuthenticated?: boolean;
  userEmail?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onMenuToggle,
  isAuthenticated = false,
  userEmail
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-4">
          {isAuthenticated && (
            <button
              onClick={onMenuToggle}
              className="rounded-md p-1.5 text-gray-500 hover:bg-surface-100 hover:text-surface-900 md:hidden"
              aria-label="Toggle navigation interface side pane"
            >
              <Menu className="h-6 w-6" />
            </button>
          )}
          
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-brand-700">
            <BookOpen className="h-6 w-6 text-brand-600" />
            <span>EduSphere <span className="text-xs font-semibold text-surface-800 tracking-wider uppercase bg-surface-100 px-1.5 py-0.5 rounded">LMS</span></span>
          </Link>
        </div>

        <nav className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-surface-800 font-medium md:inline-block">
                {userEmail}
              </span>
              <Link href="/profile" className="rounded-full bg-surface-100 p-2 text-surface-800 hover:bg-surface-200 transition-all">
                <User className="h-5 w-5" />
              </Link>
              <button 
                className="rounded-md p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                title="Terminate Session Session Workspace Boundary"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className="text-sm font-medium text-surface-800 hover:text-brand-600 px-3 py-2 transition-colors">
                Sign In
              </Link>
              <Link href="/register" className="inline-flex justify-center items-center rounded-md bg-brand-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 transition-all">
                Get Started
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};