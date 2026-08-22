"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { toast } from "sonner";
import {
  Layers,
  Lock,
  User,
  ArrowRight,
  Shield,
  Briefcase,
  UserCheck,
  Sparkles,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      toast.error("Please enter both Login ID/Email and Password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: identifier.trim(), password }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(`Welcome back, ${data.user?.fullName || "User"}!`, {
          description: `Signed in as ${data.user?.role} (${data.user?.employeeId})`,
        });
        await refreshUser();
        router.push("/");
      } else {
        toast.error(data.error || "Login failed. Please check your credentials.");
      }
    } catch {
      toast.error("Network error during sign in.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (demoIdentifier: string, demoPass: string) => {
    setIdentifier(demoIdentifier);
    setPassword(demoPass);
  };

  return (
    <div className="flex min-h-screen flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#121212]">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        {/* Brand Icon */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-700 via-purple-600 to-indigo-500 shadow-xl shadow-purple-900/40">
          <Layers className="h-7 w-7 text-white" />
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white">Dayflow</h1>
        <p className="mt-1 text-sm text-zinc-400">Human Resource Management System</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 sm:p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Login ID / Email
              </label>
              <div className="relative mt-2">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-400">
                  <User className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. admin@dayflow.io or DFSC20260001"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900/90 py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Password
                </label>
              </div>
              <div className="relative mt-2">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-400">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900/90 py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center space-x-2 rounded-xl bg-purple-600 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-purple-900/40 transition-all hover:bg-purple-500 active:scale-[0.99] disabled:opacity-50"
            >
              <span>{loading ? "AUTHENTICATING..." : "SIGN IN"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick Demo Logins Section */}
          <div className="mt-8 border-t border-zinc-800/80 pt-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Quick Demo Presets
              </span>
              <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDemoLogin("admin@dayflow.io", "admin123")}
                className="flex flex-col items-center justify-center rounded-xl border border-purple-500/30 bg-purple-950/20 p-2.5 text-center transition-all hover:bg-purple-900/30 hover:border-purple-400"
              >
                <Shield className="h-4 w-4 text-purple-400 mb-1" />
                <span className="text-xs font-bold text-purple-300">Admin</span>
                <span className="text-[10px] text-zinc-400">Sarah C.</span>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin("hr@dayflow.io", "hr12345")}
                className="flex flex-col items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-950/20 p-2.5 text-center transition-all hover:bg-indigo-900/30 hover:border-indigo-400"
              >
                <Briefcase className="h-4 w-4 text-indigo-400 mb-1" />
                <span className="text-xs font-bold text-indigo-300">HR</span>
                <span className="text-[10px] text-zinc-400">Michael S.</span>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin("alex.chen@dayflow.io", "emp12345")}
                className="flex flex-col items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-2.5 text-center transition-all hover:bg-emerald-900/30 hover:border-emerald-400"
              >
                <UserCheck className="h-4 w-4 text-emerald-400 mb-1" />
                <span className="text-xs font-bold text-emerald-300">Employee</span>
                <span className="text-[10px] text-zinc-400">Alex C.</span>
              </button>
            </div>
          </div>

          {/* Registration Notice Link */}
          <div className="mt-6 text-center border-t border-zinc-800/80 pt-4">
            <p className="text-xs text-zinc-400">
              Need to add new personnel?{" "}
              <Link
                href="/signup"
                className="font-semibold text-purple-400 hover:text-purple-300 underline underline-offset-2"
              >
                Register Employee
              </Link>
            </p>
            <p className="mt-1 text-[11px] text-zinc-400">
              * Note: Employee onboarding requires Admin or HR privileges.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}