"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { previewEmployeeId } from "@/lib/employeeId";
import { computeSalary, formatINR } from "@/lib/salary";
import {
  Layers,
  ArrowLeft,
  UserPlus,
  Building2,
  User,
  Mail,
  Phone,
  Lock,
  Briefcase,
  DollarSign,
  Sparkles,
  ShieldAlert,
} from "lucide-react";

export default function SignupPage() {
  const router = useRouter();

  const [company, setCompany] = useState("Dayflow Technologies");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("Dayflow@2026");
  const [role, setRole] = useState<"ADMIN" | "HR" | "EMPLOYEE">("EMPLOYEE");
  const [department, setDepartment] = useState("Engineering");
  const [jobTitle, setJobTitle] = useState("Software Engineer");
  const [monthlyWage, setMonthlyWage] = useState(60000);
  const [managerName, setManagerName] = useState("Sarah Connor");
  const [loading, setLoading] = useState(false);

  // Live Auto-Generated Employee ID preview
  const liveEmployeeId = previewEmployeeId(
    company || "Dayflow",
    fullName || "John Doe",
    6
  );

  // Live computed salary breakdown
  const salaryPreview = computeSalary(monthlyWage);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password) {
      toast.error("Please fill in all mandatory fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: company.trim(),
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          password,
          role,
          department: department.trim(),
          jobTitle: jobTitle.trim(),
          monthlyWage: Number(monthlyWage),
          managerName: managerName.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Employee created successfully!", {
          description: `Assigned ID: ${data.employee?.employeeId}`,
        });
        router.push("/");
      } else {
        toast.error(data.error || "Failed to register employee.");
      }
    } catch {
      toast.error("Network error during registration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 bg-[#121212] text-zinc-100">
      <div className="mx-auto max-w-3xl">
        {/* Top Return Nav */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/"
            className="flex items-center space-x-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Directory</span>
          </Link>
          <div className="flex items-center space-x-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 text-xs text-purple-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Admin / HR Provisioning</span>
          </div>
        </div>

        {/* Live Employee ID Preview Card */}
        <div className="mb-6 rounded-2xl border border-purple-500/30 bg-gradient-to-r from-purple-950/40 via-zinc-900 to-indigo-950/40 p-5 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">
                Live Auto-Generated Employee ID
              </span>
              <div className="mt-1 flex items-center space-x-3">
                <span className="font-mono text-2xl font-black tracking-wider text-white">
                  {liveEmployeeId}
                </span>
                <span className="rounded bg-purple-600/30 border border-purple-500/40 px-2 py-0.5 text-[11px] font-semibold text-purple-200">
                  Dynamic Preview
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Format: [Company Code(2)][Initials(4)][YYYY][Serial(4)] &bull; Example: OIJODO20260001
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 text-right">
              <span className="text-[10px] text-zinc-400">Net Take-Home Estimate</span>
              <p className="text-lg font-bold text-emerald-400">{formatINR(salaryPreview.netSalary)}</p>
              <span className="text-[10px] text-zinc-400">Gross: {formatINR(salaryPreview.monthlyWage)}</span>
            </div>
          </div>
        </div>

        {/* Registration Form Card */}
        <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center space-x-3 border-b border-zinc-800 pb-5 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
              <UserPlus className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Onboard New Employee</h2>
              <p className="text-xs text-zinc-400">
                Configure corporate identity, role assignment, and statutory compensation.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Section: Organization & Identity */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-3">
                1. Organization & Personal Info
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Company Name
                  </label>
                  <div className="relative">
                    <Building2 className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Dayflow Technologies"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-9 pr-3 text-xs text-zinc-100 placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-9 pr-3 text-xs text-zinc-100 placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Work Email
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. john.doe@dayflow.io"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-9 pr-3 text-xs text-zinc-100 placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-9 pr-3 text-xs text-zinc-100 placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Initial Default Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
                    <input
                      type="text"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-9 pr-3 text-xs font-mono text-zinc-100 focus:border-purple-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section: Role & Department */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-3">
                2. Position & Access Role
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Access Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as "ADMIN" | "HR" | "EMPLOYEE")}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 px-3 text-xs text-zinc-100 focus:border-purple-500 focus:outline-none"
                  >
                    <option value="EMPLOYEE">Employee</option>
                    <option value="HR">HR Specialist</option>
                    <option value="ADMIN">Administrator</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Department
                  </label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g. Engineering"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 px-3 text-xs text-zinc-100 focus:border-purple-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Job Title
                  </label>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Senior Frontend Engineer"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 px-3 text-xs text-zinc-100 focus:border-purple-500 focus:outline-none"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Section: Compensation */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-3">
                3. Compensation Package (Monthly Wage)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Monthly Gross Wage (₹ INR)
                  </label>
                  <div className="relative">
                    <DollarSign className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
                    <input
                      type="number"
                      step="1000"
                      min="10000"
                      value={monthlyWage}
                      onChange={(e) => setMonthlyWage(Number(e.target.value))}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-9 pr-3 text-xs font-bold text-zinc-100 focus:border-purple-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Reporting Manager
                  </label>
                  <input
                    type="text"
                    value={managerName}
                    onChange={(e) => setManagerName(e.target.value)}
                    placeholder="e.g. Sarah Connor"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 px-3 text-xs text-zinc-100 focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit Action */}
            <div className="flex items-center justify-end space-x-4 border-t border-zinc-800 pt-6">
              <Link
                href="/"
                className="rounded-xl bg-zinc-800 px-5 py-2.5 text-xs font-semibold text-zinc-300 hover:bg-zinc-700 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center space-x-2 rounded-xl bg-purple-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg shadow-purple-900/40 hover:bg-purple-500 active:scale-95 transition-all disabled:opacity-50"
              >
                <UserPlus className="h-4 w-4" />
                <span>{loading ? "CREATING EMPLOYEE..." : "ONBOARD EMPLOYEE"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}