"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import StatusBadge from "@/components/StatusBadge";
import SalaryBreakdownCard from "@/components/SalaryBreakdownCard";
import {
  ArrowLeft,
  Building2,
  Mail,
  Phone,
  FileText,
  Lock,
  UserCheck,
  Shield,
  Briefcase,
  GraduationCap,
  CreditCard,
} from "lucide-react";

export default function EmployeeProfileViewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const employeeId = resolvedParams.id;
  const { user } = useAuth();

  const [employeeData, setEmployeeData] = useState<{
    id: string;
    email: string;
    employeeId: string;
    role: string;
    profile: {
      fullName: string;
      company: string;
      department: string;
      jobTitle: string;
      phone?: string | null;
      avatarUrl?: string | null;
      managerName?: string | null;
      dateOfBirth?: string | null;
      address?: string | null;
      bankName?: string | null;
      accountNumber?: string | null;
      ifscCode?: string | null;
      panNumber?: string | null;
      uanNumber?: string | null;
      aboutMe?: string | null;
      skills?: string | null;
      experience?: string | null;
      education?: string | null;
    } | null;
    salaryStructure?: { monthlyWage: number; workingDays: number } | null;
  } | null>(null);

  const [canViewSalary, setCanViewSalary] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"resume" | "private" | "salary">("resume");

  useEffect(() => {
    async function fetchDetails() {
      try {
        setLoading(true);
        const res = await fetch(`/api/employees/${employeeId}`);
        if (res.ok) {
          const data = await res.json();
          setEmployeeData(data.employee);
          setCanViewSalary(data.canViewSalary);
        }
      } catch (e) {
        console.error("Failed to load employee details", e);
      } finally {
        setLoading(false);
      }
    }
    if (employeeId) {
      fetchDetails();
    }
  }, [employeeId]);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-purple-500 border-t-transparent" />
      </div>
    );
  }

  if (!employeeData) {
    return (
      <div className="mx-auto max-w-md py-20 text-center">
        <p className="text-zinc-400">Employee not found.</p>
        <Link href="/" className="mt-4 inline-block text-xs text-purple-400 underline">
          &larr; Return to directory
        </Link>
      </div>
    );
  }

  const { profile, email, role, employeeId: empCode, salaryStructure } = employeeData;
  const fullName = profile?.fullName || email;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center space-x-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Directory</span>
      </Link>

      {/* Header Profile Banner */}
      <div className="rounded-3xl border border-zinc-800 bg-[#18181b] p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
          {profile?.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.avatarUrl}
              alt={fullName}
              className="h-24 w-24 rounded-2xl object-cover ring-4 ring-purple-500/30"
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 text-3xl font-bold text-white shadow-xl">
              {fullName.substring(0, 2).toUpperCase()}
            </div>
          )}

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{fullName}</h1>
              <span className="rounded-lg bg-purple-500/20 px-2.5 py-1 font-mono text-xs font-bold text-purple-300 border border-purple-500/30">
                {empCode}
              </span>
              <span className="rounded-lg bg-zinc-800 px-2.5 py-1 text-xs font-bold text-zinc-300">
                {role}
              </span>
            </div>

            <p className="text-sm font-medium text-purple-400">
              {profile?.jobTitle || "Engineer"} &bull; {profile?.department || "Engineering"}
            </p>

            <div className="flex flex-wrap gap-4 text-xs text-zinc-400 pt-1">
              <span className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-zinc-500" />
                {profile?.company || "Dayflow"}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="h-4 w-4 text-zinc-500" />
                {email}
              </span>
              {profile?.phone && (
                <span className="flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-zinc-500" />
                  {profile.phone}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mt-8 flex border-b border-zinc-800 space-x-8 text-sm font-medium">
          <button
            onClick={() => setActiveTab("resume")}
            className={`pb-3.5 transition-colors ${
              activeTab === "resume"
                ? "border-b-2 border-purple-500 text-purple-400 font-semibold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Resume & Overview
          </button>
          <button
            onClick={() => setActiveTab("private")}
            className={`pb-3.5 transition-colors ${
              activeTab === "private"
                ? "border-b-2 border-purple-500 text-purple-400 font-semibold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Private Information
          </button>
          {canViewSalary && (
            <button
              onClick={() => setActiveTab("salary")}
              className={`pb-3.5 transition-colors ${
                activeTab === "salary"
                  ? "border-b-2 border-purple-500 text-purple-400 font-semibold"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Salary Info (Admin/HR)
            </button>
          )}
        </div>
      </div>

      {/* Tab Panels */}
      <div className="mt-6">
        {activeTab === "resume" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-2">
                About
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {profile?.aboutMe || `${fullName} is a team member at ${profile?.company || "Dayflow"}.`}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-3">
                Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {(profile?.skills
                  ? profile.skills.split(",")
                  : ["TypeScript", "Next.js", "Collaboration"]
                ).map((s, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg bg-zinc-800/80 px-2.5 py-1 text-xs text-zinc-200 border border-zinc-700/50"
                  >
                    {s.trim()}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "private" && (
          <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-2">
              Private Contact & Identification
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-zinc-400">Date of Birth:</span>
                <p className="font-semibold text-zinc-200 mt-1">{profile?.dateOfBirth || "N/A"}</p>
              </div>
              <div>
                <span className="text-zinc-400">Reporting Manager:</span>
                <p className="font-semibold text-zinc-200 mt-1">{profile?.managerName || "N/A"}</p>
              </div>
              <div className="sm:col-span-2">
                <span className="text-zinc-400">Address:</span>
                <p className="font-semibold text-zinc-200 mt-1">{profile?.address || "N/A"}</p>
              </div>
              <div>
                <span className="text-zinc-400">Bank Name:</span>
                <p className="font-semibold text-zinc-200 mt-1">{profile?.bankName || "N/A"}</p>
              </div>
              <div>
                <span className="text-zinc-400">Account Number:</span>
                <p className="font-semibold font-mono text-zinc-200 mt-1">
                  {profile?.accountNumber || "N/A"}
                </p>
              </div>
              <div>
                <span className="text-zinc-400">PAN:</span>
                <p className="font-semibold font-mono text-zinc-200 mt-1">{profile?.panNumber || "N/A"}</p>
              </div>
              <div>
                <span className="text-zinc-400">UAN:</span>
                <p className="font-semibold font-mono text-zinc-200 mt-1">{profile?.uanNumber || "N/A"}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "salary" && canViewSalary && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-purple-950/30 border border-purple-500/30 p-4 text-xs text-purple-200">
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-purple-400 shrink-0" />
                <span>Authorized Administrative Payroll View</span>
              </div>
            </div>
            <SalaryBreakdownCard
              monthlyWage={salaryStructure?.monthlyWage || 75000}
              workingDays={salaryStructure?.workingDays || 22}
            />
          </div>
        )}
      </div>
    </div>
  );
}