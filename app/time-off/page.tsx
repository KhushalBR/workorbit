"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/components/AuthProvider";
import ApplyLeaveModal from "@/components/ApplyLeaveModal";
import { toast } from "sonner";
import {
  CalendarCheck,
  Plus,
  Plane,
  HeartPulse,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RefreshCw,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";

interface LeaveItem {
  id: string;
  userId: string;
  leaveType: "PAID" | "SICK" | "UNPAID";
  startDate: string;
  endDate: string;
  daysCount: number;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  reviewerComments?: string | null;
  reviewedBy?: string | null;
  createdAt: string;
  user: {
    id: string;
    email: string;
    employeeId: string;
    role: string;
    profile: {
      fullName: string;
      avatarUrl?: string | null;
      department?: string;
      jobTitle?: string;
    } | null;
  };
}

export default function TimeOffPage() {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState<LeaveItem[]>([]);
  const [balances, setBalances] = useState({
    paidLeaveTotal: 18,
    paidLeaveAvailable: 18,
    paidLeaveTaken: 0,
    sickLeaveTotal: 12,
    sickLeaveAvailable: 12,
    sickLeaveTaken: 0,
    unpaidLeaveTaken: 0,
  });
  const [loading, setLoading] = useState(true);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PENDING" | "APPROVED" | "REJECTED">("ALL");
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  const isAdminOrHr = user ? ["ADMIN", "HR"].includes(user.role) : false;

  const fetchLeaves = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (statusFilter !== "ALL") params.append("status", statusFilter);

      const res = await fetch(`/api/leave?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setLeaves(data.leaves || []);
        if (data.leaveBalances) setBalances(data.leaveBalances);
      }
    } catch (e) {
      console.error("Failed to fetch leave requests", e);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchLeaves();
  }, [fetchLeaves]);

  const handleReview = async (id: string, status: "APPROVED" | "REJECTED") => {
    const comments =
      status === "APPROVED"
        ? "Approved by Manager / HR"
        : prompt("Enter reason for rejection (optional):") || "Request rejected by management.";

    setActionLoadingId(id);
    try {
      const res = await fetch(`/api/leave/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          reviewerComments: comments,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(`Leave request ${status.toLowerCase()}!`, {
          description: data.message,
        });
        await fetchLeaves();
      } else {
        toast.error(data.error || "Failed to update leave request");
      }
    } catch {
      toast.error("Network error during leave review");
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
              <CalendarCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white">Time Off & Leaves</h1>
              <p className="text-xs text-zinc-400">
                Manage leave allowances, apply for vacations, and process approvals.
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setApplyModalOpen(true)}
            className="flex items-center space-x-2 rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-purple-900/40 hover:bg-purple-500 active:scale-95 transition-all"
          >
            <Plus className="h-4 w-4" />
            <span>APPLY FOR LEAVE</span>
          </button>

          <button
            onClick={fetchLeaves}
            className="rounded-xl border border-zinc-800 bg-[#18181b] p-2.5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            title="Refresh Leave Data"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-purple-400" : ""}`} />
          </button>
        </div>
      </div>

      {/* Leave Balance Quota Cards */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-5 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Paid Leave Balance</span>
            <Plane className="h-4 w-4 text-purple-400" />
          </div>
          <p className="mt-2 text-3xl font-black text-white">{balances.paidLeaveAvailable} Days</p>
          <span className="text-[11px] text-zinc-400">
            Used: {balances.paidLeaveTaken} / Total: {balances.paidLeaveTotal} Days
          </span>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-5 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Sick Leave Balance</span>
            <HeartPulse className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 text-3xl font-black text-emerald-400">
            {balances.sickLeaveAvailable} Days
          </p>
          <span className="text-[11px] text-zinc-400">
            Used: {balances.sickLeaveTaken} / Total: {balances.sickLeaveTotal} Days
          </span>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-5 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Unpaid Leaves Taken</span>
            <Clock className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-2 text-3xl font-black text-amber-400">
            {balances.unpaidLeaveTaken} Days
          </p>
          <span className="text-[11px] text-zinc-400">Loss of pay quota</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-300">
          {isAdminOrHr ? "Company Leave Requests & Approvals" : "My Leave History"}
        </h2>

        <div className="flex rounded-xl bg-[#18181b] p-1 border border-zinc-800">
          {(["ALL", "PENDING", "APPROVED", "REJECTED"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                statusFilter === tab
                  ? "bg-purple-600 text-white shadow-md"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {tab === "ALL" ? "All Requests" : tab}
            </button>
          ))}
        </div>
      </div>

      {/* Leave Requests Table */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-zinc-800 bg-[#18181b] shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="border-b border-zinc-800 bg-zinc-900/60 uppercase tracking-wider text-zinc-400">
              <tr>
                {isAdminOrHr && <th className="px-6 py-3.5 font-bold">Applicant</th>}
                <th className="px-6 py-3.5 font-bold">Type</th>
                <th className="px-6 py-3.5 font-bold">Date Range</th>
                <th className="px-6 py-3.5 font-bold">Duration</th>
                <th className="px-6 py-3.5 font-bold">Reason</th>
                <th className="px-6 py-3.5 font-bold">Status</th>
                <th className="px-6 py-3.5 font-bold">Reviewer Feedback</th>
                {isAdminOrHr && <th className="px-6 py-3.5 font-bold text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-zinc-500">
                    <div className="flex justify-center">
                      <div className="h-6 w-6 animate-spin rounded-full border-2 border-purple-500 border-t-transparent" />
                    </div>
                  </td>
                </tr>
              ) : leaves.length > 0 ? (
                leaves.map((leave) => {
                  const isPending = leave.status === "PENDING";
                  const isApproved = leave.status === "APPROVED";
                  const isRejected = leave.status === "REJECTED";

                  return (
                    <tr key={leave.id} className="hover:bg-zinc-800/40 transition-colors">
                      {isAdminOrHr && (
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            {leave.user?.profile?.avatarUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={leave.user.profile.avatarUrl}
                                alt={leave.user.profile.fullName}
                                className="h-8 w-8 rounded-xl object-cover ring-1 ring-purple-500/30"
                              />
                            ) : (
                              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-600/30 text-xs font-bold text-purple-300 uppercase">
                                {(leave.user?.profile?.fullName || leave.user?.email || "U").substring(0, 2)}
                              </div>
                            )}
                            <div>
                              <p className="font-semibold text-white">
                                {leave.user?.profile?.fullName || leave.user?.email}
                              </p>
                              <span className="font-mono text-[10px] text-zinc-400">
                                {leave.user?.employeeId}
                              </span>
                            </div>
                          </div>
                        </td>
                      )}

                      <td className="px-6 py-4 font-bold text-zinc-200">
                        <span
                          className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                            leave.leaveType === "PAID"
                              ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                              : leave.leaveType === "SICK"
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                              : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                          }`}
                        >
                          {leave.leaveType} LEAVE
                        </span>
                      </td>

                      <td className="px-6 py-4 font-mono text-zinc-300">
                        {leave.startDate} &rarr; {leave.endDate}
                      </td>

                      <td className="px-6 py-4 font-semibold text-zinc-100">
                        {leave.daysCount} {leave.daysCount === 1 ? "Day" : "Days"}
                      </td>

                      <td className="px-6 py-4 max-w-xs text-zinc-300 truncate" title={leave.reason}>
                        {leave.reason}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold border ${
                            isApproved
                              ? "bg-emerald-950/40 text-emerald-400 border-emerald-500/30"
                              : isRejected
                              ? "bg-red-950/40 text-red-400 border-red-500/30"
                              : "bg-amber-950/40 text-amber-400 border-amber-500/30 animate-pulse"
                          }`}
                        >
                          {isApproved ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : isRejected ? (
                            <XCircle className="h-3 w-3" />
                          ) : (
                            <AlertCircle className="h-3 w-3" />
                          )}
                          <span>{leave.status}</span>
                        </span>
                      </td>

                      <td className="px-6 py-4 text-zinc-400 max-w-xs truncate">
                        {leave.reviewerComments ? (
                          <span className="flex items-center gap-1 text-zinc-300">
                            <MessageSquare className="h-3 w-3 text-purple-400" />
                            <span className="truncate">{leave.reviewerComments}</span>
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>

                      {isAdminOrHr && (
                        <td className="px-6 py-4 text-right">
                          {isPending ? (
                            <div className="flex items-center justify-end space-x-2">
                              <button
                                onClick={() => handleReview(leave.id, "APPROVED")}
                                disabled={actionLoadingId === leave.id}
                                className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-md shadow-emerald-950 hover:bg-emerald-500 transition-colors disabled:opacity-50"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleReview(leave.id, "REJECTED")}
                                disabled={actionLoadingId === leave.id}
                                className="rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-md shadow-red-950 hover:bg-red-500 transition-colors disabled:opacity-50"
                              >
                                Reject
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] text-zinc-500 italic">
                              Reviewed by {leave.reviewedBy || "HR"}
                            </span>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-zinc-500">
                    No leave requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Apply Leave Modal */}
      <ApplyLeaveModal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        onSuccess={fetchLeaves}
      />
    </div>
  );
}