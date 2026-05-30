"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { useLogoutServerMutation, logOutState } from "@/lib/redux/authSlice";
import { RootState } from "@/lib/redux/store";

interface NavbarProps {
  onToggleSidebar?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const dispatch = useDispatch();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [logoutServer] = useLogoutServerMutation();

  const handleLogout = async () => {
    try {
      // Optimistically clear local state layers and hit server cookie invalidation
      dispatch(logOutState());
      await logoutServer().unwrap();
    } catch (error) {
      console.error("Network sync failure during log out execution:", error);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left Side: Brand Logo & Mobile Trigger Toggle */}
        <div className="flex items-center gap-4">
          {isAuthenticated && (
            <button
              onClick={onToggleSidebar}
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 focus:outline-none lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
              aria-label="Toggle navigation structural sidebar"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
          )}
          
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-indigo-600 dark:text-indigo-400">
            <span className="bg-indigo-600 p-1.5 text-white rounded-lg text-sm font-black tracking-widest uppercase">LMS</span>
            <span className="hidden sm:inline text-slate-900 dark:text-white text-lg">Enterprise</span>
          </Link>
        </div>

        {/* Right Side: Identity Management & Direct CTA Layers */}
        <div className="flex items-center gap-4">
          {isAuthenticated && user ? (
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                type="button"
                className="flex items-center gap-3 rounded-full p-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 font-medium text-white shadow-sm">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden text-left md:block">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{user.name}</p>
                  <span className="inline-flex items-center rounded-md bg-indigo-50 px-1.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10 dark:bg-indigo-900/40 dark:text-indigo-300">
                    {user.role.toUpperCase()}
                  </span>
                </div>
              </button>

              {/* Action Dropdown Card */}
              {isDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-20 dark:bg-slate-800 dark:ring-slate-700">
                    <div className="border-b border-slate-100 px-4 py-2 dark:border-slate-700">
                      <p className="truncate text-xs text-slate-400 dark:text-slate-500">Signed in as</p>
                      <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-200">{user.email}</p>
                    </div>
                    
                    <Link
                      href={`/${user.role}/dashboard`}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700/50"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      Dashboard Home
                    </Link>
                    <Link
                      href="/profile"
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700/50"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      My Profile Layout
                    </Link>
                    
                    <button
                      type="button"
                      onClick={() => {
                        setIsDropdownOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left block px-4 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"
                    >
                      Sign Out Session
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                Sign In
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};