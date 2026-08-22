"use client";

import React, { useState } from "react";
import {
  X,
  Building2,
  Mail,
  Phone,
  Calendar,
  CreditCard,
  FileText,
  Lock,
  UserCheck,
  Shield,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import StatusBadge from "./StatusBadge";
import SalaryBreakdownCard from "./SalaryBreakdownCard";
import { EmployeeDirectoryItem } from "./EmployeeCard";

interface EmployeeDetailModalProps {
  employee: EmployeeDirectoryItem | null;
  isOpen: boolean;
  onClose: () => void;
  canViewSalary: boolean;
  salaryStructure?: { monthlyWage: number; workingDays: number } | null;
}

export default function EmployeeDetailModal({
  employee,
  isOpen,
  onClose,
  canViewSalary,
  salaryStructure,
}: EmployeeDetailModalProps) {
  const [activeTab, setActiveTab] = useState<"resume" | "private" | "salary">("resume");

  if (!isOpen || !employee) return null;

  const { profile, employeeId, email, role, status } = employee;
  const fullName = profile?.fullName || email.split("@")[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-800 bg-[#18181b] shadow-2xl text-zinc-100">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-800 bg-[#18181b]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center space-x-3">
            <h2 className="text-lg font-bold text-white">Employee Profile</h2>
            <StatusBadge status={status} size="sm" />
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Profile Banner */}
        <div className="p-6 pb-2">
          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-5">
            {profile?.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatarUrl}
                alt={fullName}
                className="h-20 w-20 rounded-2xl object-cover ring-2 ring-purple-500/40"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 text-2xl font-bold text-white shadow-lg">
                {fullName.substring(0, 2).toUpperCase()}
              </div>
            )}

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold text-white">{fullName}</h1>
                <span className="rounded bg-purple-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-purple-300 border border-purple-500/30">
                  {employeeId}
                </span>
                <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs font-semibold text-zinc-300">
                  {role}
                </span>
              </div>
              <p className="text-sm font-medium text-purple-400">
                {profile?.jobTitle || "Software Engineer"} &bull; {profile?.department || "Engineering"}
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-zinc-400 pt-1">
                <span className="flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5 text-zinc-400" />
                  {profile?.company || "Dayflow"}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5 text-zinc-400" />
                  {email}
                </span>
                {profile?.phone && (
                  <span className="flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5 text-zinc-400" />
                    {profile.phone}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-6 flex border-b border-zinc-800 space-x-6 text-sm font-medium">
            <button
              onClick={() => setActiveTab("resume")}
              className={`pb-3 transition-colors ${
                activeTab === "resume"
                  ? "border-b-2 border-purple-500 text-purple-400 font-semibold"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Resume & Overview
            </button>
            <button
              onClick={() => setActiveTab("private")}
              className={`pb-3 transition-colors ${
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
                className={`pb-3 transition-colors ${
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

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === "resume" && (
            <div className="space-y-6">
              {/* About Me */}
              <div className="rounded-xl border border-zinc-800 bg-[#121212] p-4">
                <h4 className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-purple-400">
                  <FileText className="h-4 w-4" />
                  <span>About Me</span>
                </h4>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  {profile?.aboutMe ||
                    `${fullName} is a dedicated member of the ${
                      profile?.department || "Engineering"
                    } team at ${profile?.company || "Dayflow"}.`}
                </p>
              </div>

              {/* Skills */}
              <div className="rounded-xl border border-zinc-800 bg-[#121212] p-4">
                <h4 className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-purple-400">
                  <Briefcase className="h-4 w-4" />
                  <span>Skills & Competencies</span>
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(profile?.skills
                    ? profile.skills.split(",")
                    : ["TypeScript", "Next.js", "Teamwork", "Problem Solving"]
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

              {/* Experience & Education */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-zinc-800 bg-[#121212] p-4">
                  <h4 className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-purple-400">
                    <Briefcase className="h-4 w-4" />
                    <span>Work Experience</span>
                  </h4>
                  <p className="mt-2 text-xs text-zinc-300 leading-relaxed">
                    {profile?.experience || "Experienced professional in tech and operations."}
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121212] p-4">
                  <h4 className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-purple-400">
                    <GraduationCap className="h-4 w-4" />
                    <span>Education</span>
                  </h4>
                  <p className="mt-2 text-xs text-zinc-300 leading-relaxed">
                    {profile?.education || "Bachelor's Degree in Computer Science / Business"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "private" && (
            <div className="space-y-6">
              {/* Personal Details */}
              <div className="rounded-xl border border-zinc-800 bg-[#121212] p-4">
                <h4 className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-purple-400">
                  <UserCheck className="h-4 w-4" />
                  <span>Personal Demographics</span>
                </h4>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-zinc-400">Date of Birth:</span>
                    <p className="font-semibold text-zinc-200 mt-0.5">
                      {profile?.dateOfBirth || "1994-08-22"}
                    </p>
                  </div>
                  <div>
                    <span className="text-zinc-400">Reporting Manager:</span>
                    <p className="font-semibold text-zinc-200 mt-0.5">
                      {profile?.managerName || "Sarah Connor (COO)"}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-zinc-400">Residential Address:</span>
                    <p className="font-semibold text-zinc-200 mt-0.5">
                      {profile?.address || "104 Tech Park Boulevard, Bengaluru, Karnataka"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bank & Tax Identifiers */}
              <div className="rounded-xl border border-zinc-800 bg-[#121212] p-4">
                <h4 className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-purple-400">
                  <CreditCard className="h-4 w-4" />
                  <span>Banking & Statutory Identification (PAN / UAN)</span>
                </h4>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-zinc-400">Bank Name:</span>
                    <p className="font-semibold text-zinc-200 mt-0.5">
                      {profile?.bankName || "HDFC Bank"}
                    </p>
                  </div>
                  <div>
                    <span className="text-zinc-400">Account Number:</span>
                    <p className="font-semibold font-mono text-zinc-200 mt-0.5">
                      {profile?.accountNumber ? `•••• •••• ${profile.accountNumber.slice(-4)}` : "50100492817492"}
                    </p>
                  </div>
                  <div>
                    <span className="text-zinc-400">IFSC Code:</span>
                    <p className="font-semibold font-mono text-zinc-200 mt-0.5">
                      {profile?.ifscCode || "HDFC0001234"}
                    </p>
                  </div>
                  <div>
                    <span className="text-zinc-400">PAN Number:</span>
                    <p className="font-semibold font-mono text-zinc-200 mt-0.5">
                      {profile?.panNumber || "ABCDE1234F"}
                    </p>
                  </div>
                  <div>
                    <span className="text-zinc-400">UAN (PF Identifier):</span>
                    <p className="font-semibold font-mono text-zinc-200 mt-0.5">
                      {profile?.uanNumber || "100987654321"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "salary" && canViewSalary && (
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-purple-950/40 border border-purple-500/30 p-3 text-xs text-purple-300">
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-purple-400" />
                  <span>Confidential Salary View &bull; Authorized for Admin & HR only.</span>
                </div>
              </div>
              <SalaryBreakdownCard
                monthlyWage={salaryStructure?.monthlyWage || 75000}
                workingDays={salaryStructure?.workingDays || 22}
              />
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end border-t border-zinc-800 bg-[#121212] px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-xl bg-zinc-800 px-5 py-2 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}