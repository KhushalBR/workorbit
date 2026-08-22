"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";
import StatusBadge from "@/components/StatusBadge";
import SalaryBreakdownCard from "@/components/SalaryBreakdownCard";
import { toast } from "sonner";
import {
  User,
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
  Save,
  CheckCircle2,
} from "lucide-react";

export default function ProfilePage() {
  const { user, refreshUser, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<"resume" | "private" | "salary" | "security">("resume");
  const [saving, setSaving] = useState(false);

  // Form states initialized with user profile
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [aboutMe, setAboutMe] = useState("");
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [education, setEducation] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [address, setAddress] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifscCode, setIfscCode] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [uanNumber, setUanNumber] = useState("");

  // Populate state when user loads
  useEffect(() => {
    if (user?.profile) {
      const p = user.profile;
      setFullName(p.fullName || "");
      setPhone(p.phone || "");
      setAboutMe(p.aboutMe || "");
      setSkills(p.skills || "");
      setExperience(p.experience || "");
      setEducation(p.education || "");
      setDateOfBirth(p.dateOfBirth || "");
      setAddress(p.address || "");
      setBankName(p.bankName || "");
      setAccountNumber(p.accountNumber || "");
      setIfscCode(p.ifscCode || "");
      setPanNumber(p.panNumber || "");
      setUanNumber(p.uanNumber || "");
    }
  }, [user]);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-purple-500 border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md py-20 text-center">
        <p className="text-zinc-400">Please sign in to view your profile.</p>
      </div>
    );
  }

  const isAdminOrHr = ["ADMIN", "HR"].includes(user.role);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/employees/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          aboutMe,
          skills,
          experience,
          education,
          dateOfBirth,
          address,
          bankName,
          accountNumber,
          ifscCode,
          panNumber,
          uanNumber,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Profile saved successfully!");
        await refreshUser();
      } else {
        toast.error(data.error || "Failed to update profile");
      }
    } catch {
      toast.error("Network error saving profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Profile Banner */}
      <div className="rounded-3xl border border-zinc-800 bg-[#18181b] p-6 sm:p-8 shadow-xl shadow-black/40">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
            {user.profile?.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.profile.avatarUrl}
                alt={user.profile.fullName || user.email}
                className="h-24 w-24 rounded-2xl object-cover ring-4 ring-purple-500/30"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 text-3xl font-bold text-white shadow-xl shadow-purple-900/40">
                {(user.profile?.fullName || user.email).substring(0, 2).toUpperCase()}
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {user.profile?.fullName || user.email}
                </h1>
                <span className="rounded-lg bg-purple-500/20 px-2.5 py-1 font-mono text-xs font-bold text-purple-300 border border-purple-500/30">
                  {user.employeeId}
                </span>
                <span
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                    user.role === "ADMIN"
                      ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                      : user.role === "HR"
                      ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                      : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                  }`}
                >
                  {user.role}
                </span>
                <StatusBadge status={user.liveStatus} size="sm" />
              </div>

              <p className="text-sm font-medium text-purple-400">
                {user.profile?.jobTitle || "Software Engineer"} &bull;{" "}
                {user.profile?.department || "Engineering"}
              </p>

              <div className="flex flex-wrap gap-4 text-xs text-zinc-400 pt-1">
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-zinc-500" />
                  {user.profile?.company || "Dayflow Technologies"}
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="h-4 w-4 text-zinc-500" />
                  {user.email}
                </span>
                {user.profile?.phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone className="h-4 w-4 text-zinc-500" />
                    {user.profile.phone}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            form="profile-form"
            disabled={saving}
            className="flex items-center justify-center space-x-2 rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-purple-900/40 hover:bg-purple-500 active:scale-95 transition-all disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? "SAVING..." : "SAVE PROFILE"}</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="mt-8 flex border-b border-zinc-800 space-x-8 text-sm font-medium overflow-x-auto">
          <button
            onClick={() => setActiveTab("resume")}
            className={`pb-3.5 whitespace-nowrap transition-colors ${
              activeTab === "resume"
                ? "border-b-2 border-purple-500 text-purple-400 font-semibold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Resume & Overview
          </button>
          <button
            onClick={() => setActiveTab("private")}
            className={`pb-3.5 whitespace-nowrap transition-colors ${
              activeTab === "private"
                ? "border-b-2 border-purple-500 text-purple-400 font-semibold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Private Information
          </button>
          {isAdminOrHr ? (
            <button
              onClick={() => setActiveTab("salary")}
              className={`pb-3.5 whitespace-nowrap transition-colors ${
                activeTab === "salary"
                  ? "border-b-2 border-purple-500 text-purple-400 font-semibold"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Salary Info (Admin/HR)
            </button>
          ) : null}
          <button
            onClick={() => setActiveTab("security")}
            className={`pb-3.5 whitespace-nowrap transition-colors ${
              activeTab === "security"
                ? "border-b-2 border-purple-500 text-purple-400 font-semibold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Security
          </button>
        </div>
      </div>

      {/* Profile Form Details */}
      <form id="profile-form" onSubmit={handleSaveProfile} className="mt-6">
        {activeTab === "resume" && (
          <div className="space-y-6">
            {/* About & Summary */}
            <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 shadow-sm">
              <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3 mb-4">
                <FileText className="h-5 w-5 text-purple-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
                  Professional Summary
                </h3>
              </div>
              <textarea
                rows={4}
                value={aboutMe}
                onChange={(e) => setAboutMe(e.target.value)}
                placeholder="Share your background, core focus areas, and achievements..."
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 p-3.5 text-xs text-zinc-100 placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>

            {/* Skills */}
            <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 shadow-sm">
              <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3 mb-4">
                <Briefcase className="h-5 w-5 text-purple-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
                  Skills & Technologies (Comma-separated)
                </h3>
              </div>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="e.g. Next.js, TypeScript, PostgreSQL, Tailwind CSS, System Architecture"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
              />
            </div>

            {/* Experience & Education */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 shadow-sm">
                <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3 mb-4">
                  <Briefcase className="h-5 w-5 text-purple-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
                    Past Work Experience
                  </h3>
                </div>
                <textarea
                  rows={4}
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder="e.g. Senior Software Engineer @ NeoTech (2020-2023)..."
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 p-3.5 text-xs text-zinc-100 placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 shadow-sm">
                <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3 mb-4">
                  <GraduationCap className="h-5 w-5 text-purple-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
                    Education & Degrees
                  </h3>
                </div>
                <textarea
                  rows={4}
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  placeholder="e.g. B.Tech in Computer Science - IIT Madras..."
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 p-3.5 text-xs text-zinc-100 placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "private" && (
          <div className="space-y-6">
            {/* Demographics & Contact */}
            <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 shadow-sm">
              <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3 mb-4">
                <UserCheck className="h-5 w-5 text-purple-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
                  Personal Demographics & Address
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-100 focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-100 focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-100 focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Reporting Manager
                  </label>
                  <input
                    type="text"
                    disabled
                    value={user.profile?.managerName || "Sarah Connor"}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-zinc-400 cursor-not-allowed"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Residential Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, City, State, PIN"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-100 focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Bank Details & Statutory Identifiers */}
            <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 shadow-sm">
              <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3 mb-4">
                <CreditCard className="h-5 w-5 text-purple-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
                  Banking & Statutory Identification (PAN / UAN)
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="e.g. HDFC Bank"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-100 focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Account Number
                  </label>
                  <input
                    type="text"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="e.g. 50100492817492"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs font-mono text-zinc-100 focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    IFSC Code
                  </label>
                  <input
                    type="text"
                    value={ifscCode}
                    onChange={(e) => setIfscCode(e.target.value.toUpperCase())}
                    placeholder="e.g. HDFC0001234"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs font-mono text-zinc-100 uppercase focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Permanent Account Number (PAN)
                  </label>
                  <input
                    type="text"
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                    placeholder="e.g. ABCDE1234F"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs font-mono text-zinc-100 uppercase focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Universal Account Number (UAN)
                  </label>
                  <input
                    type="text"
                    value={uanNumber}
                    onChange={(e) => setUanNumber(e.target.value)}
                    placeholder="e.g. 100987654321"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs font-mono text-zinc-100 focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "salary" && isAdminOrHr && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-purple-950/30 border border-purple-500/30 p-4 text-xs text-purple-200">
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-purple-400 shrink-0" />
                <span>
                  Privileged Wage Disclosure: This breakdown is confidential and only accessible to
                  Admin and HR roles.
                </span>
              </div>
            </div>
            <SalaryBreakdownCard
              monthlyWage={(user.salaryStructure as { monthlyWage?: number })?.monthlyWage || 80000}
              workingDays={(user.salaryStructure as { workingDays?: number })?.workingDays || 22}
            />
          </div>
        )}

        {activeTab === "security" && (
          <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 shadow-sm">
            <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3 mb-4">
              <Lock className="h-5 w-5 text-purple-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
                Security & Authentication
              </h3>
            </div>
            <p className="text-xs text-zinc-400">
              Session is encrypted using HS256 JWT tokens. Passwords are securely hashed with bcrypt.
            </p>
            <div className="mt-4 flex items-center space-x-2 text-xs text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>Two-Factor Isolation Active for Admin/HR Routes</span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}