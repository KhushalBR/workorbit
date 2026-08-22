"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "./AuthProvider";
import {
  Users,
  Clock,
  CalendarCheck,
  LogOut,
  User,
  Plane,
  ChevronDown,
  Layers,
  Sparkles,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const { user, isCheckedIn, isOnLeave, checkInTime, checkIn, checkOut, logout, loading } =
    useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Do not render navbar on auth pages
  if (pathname === "/login" || pathname === "/signup") {
    return null;
  }

  const navLinks = [
    { label: "Employees", href: "/", icon: Users },
    { label: "Attendance", href: "/attendance", icon: Clock },
    { label: "Time Off", href: "/time-off", icon: CalendarCheck },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-[#121212]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Brand / Logo */}
        <div className="flex items-center space-x-8">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-700 via-purple-600 to-indigo-500 shadow-lg shadow-purple-900/30 transition-transform group-hover:scale-105">
              <Layers className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-bold tracking-tight text-white">Dayflow</span>
                <span className="rounded bg-purple-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-purple-400 border border-purple-500/20">
                  HRMS
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 hidden sm:block">Human Resource System</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-purple-600/15 text-purple-300 border border-purple-500/30 shadow-inner"
                      : "text-zinc-400 hover:bg-zinc-800/80 hover:text-zinc-200"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-purple-400" : "text-zinc-400"}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Systray Section */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {!loading && user ? (
            <>
              {/* Quick Action Toggle Check-In / Check-Out */}
              <div className="flex items-center">
                {isOnLeave ? (
                  <div className="flex items-center space-x-2 rounded-lg bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-400">
                    <Plane className="h-4 w-4" />
                    <span>On Leave Today</span>
                  </div>
                ) : isCheckedIn ? (
                  <button
                    onClick={checkOut}
                    className="group relative flex items-center space-x-2 rounded-lg bg-red-950/40 border border-red-500/30 px-3 py-1.5 text-xs font-semibold text-red-300 transition-all hover:bg-red-900/60 hover:border-red-400"
                    title="Click to Check Out"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span>
                      Check Out &rarr;{" "}
                      <span className="text-zinc-400 font-normal ml-1">
                        {checkInTime ? `(Since ${checkInTime})` : ""}
                      </span>
                    </span>
                  </button>
                ) : (
                  <button
                    onClick={checkIn}
                    className="flex items-center space-x-2 rounded-lg bg-purple-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-purple-900/30 transition-all hover:bg-purple-500 active:scale-95"
                    title="Click to Check In"
                  >
                    <span className="h-2 w-2 rounded-full bg-red-400"></span>
                    <span>Check IN &rarr;</span>
                  </button>
                )}
              </div>

              {/* Status Indicator Dot (Systray) */}
              <div
                className="flex items-center justify-center p-1 rounded-full bg-zinc-900 border border-zinc-800"
                title={
                  isOnLeave
                    ? "Status: On Approved Leave"
                    : isCheckedIn
                    ? `Status: Present (Checked in at ${checkInTime || "today"})`
                    : "Status: Checked Out / Absent"
                }
              >
                {isOnLeave ? (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/20 text-amber-400">
                    <Plane className="h-3.5 w-3.5" />
                  </div>
                ) : isCheckedIn ? (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <div className="h-2.5 w-2.5 rounded-full bg-[#22c55e] ring-2 ring-emerald-500/40 animate-pulse" />
                  </div>
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                    <div className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
                  </div>
                )}
              </div>

              {/* Profile Avatar with Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 rounded-xl bg-zinc-900/80 border border-zinc-800 p-1.5 pr-2.5 transition-all hover:border-zinc-700 focus:outline-none"
                >
                  {user.profile?.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.profile.avatarUrl}
                      alt={user.profile.fullName || user.email}
                      className="h-7 w-7 rounded-lg object-cover ring-1 ring-purple-500/30"
                    />
                  ) : (
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 text-xs font-bold text-white uppercase">
                      {(user.profile?.fullName || user.email).substring(0, 2)}
                    </div>
                  )}
                  <div className="text-left hidden lg:block">
                    <p className="text-xs font-semibold text-zinc-200 leading-none">
                      {user.profile?.fullName || user.email.split("@")[0]}
                    </p>
                    <span className="text-[10px] text-zinc-400 leading-none">
                      {user.employeeId}
                    </span>
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 origin-top-right rounded-xl border border-zinc-800 bg-[#18181b] p-2 shadow-2xl shadow-black/80 ring-1 ring-white/5 focus:outline-none animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-3 py-2 border-b border-zinc-800/80">
                      <p className="text-sm font-semibold text-zinc-100 truncate">
                        {user.profile?.fullName || user.email}
                      </p>
                      <p className="text-xs text-zinc-400 truncate">{user.email}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-zinc-400">
                          {user.employeeId}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            user.role === "ADMIN"
                              ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                              : user.role === "HR"
                              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                              : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          }`}
                        >
                          {user.role}
                        </span>
                      </div>
                    </div>

                    <div className="mt-1.5 space-y-1">
                      <Link
                        href="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center space-x-2.5 rounded-lg px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
                      >
                        <User className="h-4 w-4 text-purple-400" />
                        <span>My Profile</span>
                      </Link>
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          logout();
                        }}
                        className="flex w-full items-center space-x-2.5 rounded-lg px-3 py-2 text-xs font-medium text-red-400 transition-colors hover:bg-red-950/40 hover:text-red-300"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <Link
              href="/login"
              className="flex items-center space-x-2 rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-purple-900/30 hover:bg-purple-500"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Nav Links Bar */}
      <div className="flex md:hidden border-t border-zinc-800/80 px-4 py-2 overflow-x-auto space-x-2 bg-zinc-950/60">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive =
            link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                isActive
                  ? "bg-purple-600/20 text-purple-300 border border-purple-500/30"
                  : "text-zinc-400 hover:bg-zinc-800"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
}