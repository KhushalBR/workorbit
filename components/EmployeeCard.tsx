"use client";

import React from "react";
import { Plane, Mail, Phone, Building2 } from "lucide-react";

export interface EmployeeDirectoryItem {
  id: string;
  email: string;
  employeeId: string;
  role: "ADMIN" | "HR" | "EMPLOYEE";
  status: "PRESENT" | "ABSENT" | "ON_LEAVE";
  salaryStructure?: { monthlyWage: number; workingDays: number } | null;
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
}

interface EmployeeCardProps {
  employee: EmployeeDirectoryItem;
  onClick: () => void;
}

export default function EmployeeCard({ employee, onClick }: EmployeeCardProps) {
  const { profile, employeeId, email, role, status } = employee;
  const fullName = profile?.fullName || email.split("@")[0];
  const jobTitle = profile?.jobTitle || "Team Member";
  const department = profile?.department || "General";
  const avatar = profile?.avatarUrl;

  return (
    <div
      onClick={onClick}
      className="group relative cursor-pointer rounded-2xl border border-zinc-800 bg-[#18181b] p-5 shadow-lg shadow-black/40 transition-all duration-200 hover:-translate-y-1 hover:border-purple-500/50 hover:bg-[#202025] hover:shadow-purple-900/20"
    >
      {/* Top-Right Status Indicator Dot */}
      <div className="absolute right-4 top-4 flex items-center space-x-1.5">
        {status === "ON_LEAVE" ? (
          <div
            className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/20 text-amber-400 ring-1 ring-amber-500/30"
            title="Status: On Approved Leave"
          >
            <Plane className="h-3.5 w-3.5" />
          </div>
        ) : status === "PRESENT" ? (
          <div
            className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20"
            title="Status: Present"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e] ring-2 ring-emerald-500/40 animate-pulse" />
          </div>
        ) : (
          <div
            className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500/20"
            title="Status: Absent / Checked Out"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
          </div>
        )}
      </div>

      {/* Avatar & Core Info */}
      <div className="flex items-start space-x-4">
        {avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatar}
            alt={fullName}
            className="h-14 w-14 rounded-2xl object-cover ring-2 ring-purple-500/30 group-hover:ring-purple-400"
          />
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 text-lg font-bold text-white shadow-md">
            {fullName.substring(0, 2).toUpperCase()}
          </div>
        )}

        <div className="flex-1 pr-6">
          <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors truncate">
            {fullName}
          </h3>
          <p className="text-xs font-medium text-purple-400 truncate">{jobTitle}</p>
          <div className="mt-1 flex items-center space-x-2">
            <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
              {employeeId}
            </span>
            <span
              className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                role === "ADMIN"
                  ? "bg-purple-500/20 text-purple-300"
                  : role === "HR"
                  ? "bg-indigo-500/20 text-indigo-300"
                  : "bg-zinc-800 text-zinc-400"
              }`}
            >
              {role}
            </span>
          </div>
        </div>
      </div>

      {/* Metadata Footers */}
      <div className="mt-5 space-y-1.5 border-t border-zinc-800/80 pt-3 text-xs text-zinc-400">
        <div className="flex items-center space-x-2 truncate">
          <Building2 className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
          <span className="truncate">{department}</span>
        </div>
        <div className="flex items-center space-x-2 truncate">
          <Mail className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
          <span className="truncate text-zinc-300">{email}</span>
        </div>
        {profile?.phone && (
          <div className="flex items-center space-x-2 truncate">
            <Phone className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
            <span className="truncate">{profile.phone}</span>
          </div>
        )}
      </div>

      {/* Action Hover Prompt */}
      <div className="mt-4 flex items-center justify-between rounded-lg bg-zinc-900/60 px-3 py-1.5 text-[11px] font-medium text-zinc-400 group-hover:text-purple-300 group-hover:bg-purple-950/30 transition-colors">
        <span>View Profile Details</span>
        <span>&rarr;</span>
      </div>
    </div>
  );
}