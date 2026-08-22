"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/components/AuthProvider";
import StatusBadge from "@/components/StatusBadge";
import {
  Clock,
  Calendar,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Search,
  Filter,
  RefreshCw,
  User,
  Plane,
  XCircle,
  Layers,
} from "lucide-react";

interface AttendanceRecord {
  id: string;
  userId: string;
  date: string;
  checkInTime: string | null;
  checkOutTime: string | null;
  workHours: number;
  extraHours: number;
  status: string;
  user: {
    id: string;
    email: string;
    employeeId: string;
    role: string;
    profile: {
      fullName: string;
      avatarUrl: string | null;
      department: string;
      jobTitle: string;
    } | null;
  };
}

export default function AttendancePage() {
  const { user, isCheckedIn, checkInTime, checkIn, checkOut } = useAuth();
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [stats, setStats] = useState({
    presentCount: 0,
    leaveCount: 0,
    absentCount: 0,
    totalWorkHours: 0,
    totalExtraHours: 0,
    workingDaysStandard: 22,
  });
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"MY_LOGS" | "MASTER_LIST">("MY_LOGS");

  const isAdminOrHr = user ? ["ADMIN", "HR"].includes(user.role) : false;

  const fetchAttendance = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedDate) params.append("date", selectedDate);
      if (viewMode === "MY_LOGS" && user) {
        params.append("userId", user.id);
      }

      const res = await fetch(`/api/attendance?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setRecords(data.records || []);
        if (data.stats) setStats(data.stats);
      }
    } catch (e) {
      console.error("Failed to fetch attendance logs", e);
    } finally {
      setLoading(false);
    }
  }, [selectedDate, viewMode, user]);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);

  const filteredRecords = records.filter((r) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      r.user?.profile?.fullName?.toLowerCase().includes(q) ||
      r.user?.employeeId?.toLowerCase().includes(q) ||
      r.user?.email?.toLowerCase().includes(q) ||
      r.date.includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white">Attendance Tracking</h1>
              <p className="text-xs text-zinc-400">
                Log daily check-in / check-out times, calculate work duration and overtime hours.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Check-In / Check-Out Controls */}
        <div className="flex items-center space-x-3">
          {isCheckedIn ? (
            <button
              onClick={checkOut}
              className="flex items-center space-x-2 rounded-xl bg-red-950/40 border border-red-500/40 px-4 py-2 text-xs font-bold text-red-300 shadow-md transition-all hover:bg-red-900/60 hover:border-red-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>
                Check Out &rarr;{" "}
                <span className="text-zinc-400 font-normal">
                  {checkInTime ? `(Since ${checkInTime})` : ""}
                </span>
              </span>
            </button>
          ) : (
            <button
              onClick={checkIn}
              className="flex items-center space-x-2 rounded-xl bg-purple-600 px-5 py-2 text-xs font-bold text-white shadow-lg shadow-purple-900/40 hover:bg-purple-500 active:scale-95 transition-all"
            >
              <span className="h-2 w-2 rounded-full bg-red-400"></span>
              <span>Check IN &rarr;</span>
            </button>
          )}

          <button
            onClick={fetchAttendance}
            className="rounded-xl border border-zinc-800 bg-[#18181b] p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            title="Refresh Attendance"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-purple-400" : ""}`} />
          </button>
        </div>
      </div>

      {/* Summary KPI Chips */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-4 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Days Present</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-black text-white">{stats.presentCount}</p>
          <span className="text-[11px] text-zinc-400">
            Standard: {stats.workingDaysStandard} days
          </span>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-4 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Leaves Taken</span>
            <Plane className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-2 text-2xl font-black text-amber-400">{stats.leaveCount}</p>
          <span className="text-[11px] text-zinc-400">Approved time-off</span>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-4 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Total Hours Worked</span>
            <Clock className="h-4 w-4 text-purple-400" />
          </div>
          <p className="mt-2 text-2xl font-black text-purple-300">{stats.totalWorkHours} hrs</p>
          <span className="text-[11px] text-zinc-400">Standard: 8.0 hrs / day</span>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-4 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Extra Hours (Overtime)</span>
            <TrendingUp className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="mt-2 text-2xl font-black text-indigo-400">{stats.totalExtraHours} hrs</p>
          <span className="text-[11px] text-zinc-400">Hours exceeding 8.0h threshold</span>
        </div>
      </div>

      {/* Admin View Mode Switch & Filters */}
      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Toggle Mode for Admin / HR */}
        {isAdminOrHr ? (
          <div className="flex rounded-xl bg-[#18181b] p-1 border border-zinc-800">
            <button
              onClick={() => setViewMode("MY_LOGS")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                viewMode === "MY_LOGS"
                  ? "bg-purple-600 text-white shadow-md"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              My Attendance Logs
            </button>
            <button
              onClick={() => setViewMode("MASTER_LIST")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                viewMode === "MASTER_LIST"
                  ? "bg-purple-600 text-white shadow-md"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Master Company Logs (All Staff)
            </button>
          </div>
        ) : (
          <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-300">
            Monthly Attendance Records
          </h2>
        )}

        {/* Date Filter & Search */}
        <div className="flex flex-wrap items-center gap-3">
          {viewMode === "MASTER_LIST" && (
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search staff name or ID..."
                className="rounded-xl border border-zinc-800 bg-[#18181b] py-1.5 pl-8 pr-3 text-xs text-zinc-100 placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
              />
            </div>
          )}

          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-zinc-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="rounded-xl border border-zinc-800 bg-[#18181b] px-3 py-1.5 text-xs text-zinc-100 focus:border-purple-500 focus:outline-none"
            />
            {selectedDate && (
              <button
                onClick={() => setSelectedDate("")}
                className="text-xs text-purple-400 hover:text-purple-300 underline"
              >
                Clear Date
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-zinc-800 bg-[#18181b] shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="border-b border-zinc-800 bg-zinc-900/60 uppercase tracking-wider text-zinc-400">
              <tr>
                {viewMode === "MASTER_LIST" && <th className="px-6 py-3.5 font-bold">Employee</th>}
                <th className="px-6 py-3.5 font-bold">Date</th>
                <th className="px-6 py-3.5 font-bold">Check In</th>
                <th className="px-6 py-3.5 font-bold">Check Out</th>
                <th className="px-6 py-3.5 font-bold">Work Hours</th>
                <th className="px-6 py-3.5 font-bold">Extra Hours (Overtime)</th>
                <th className="px-6 py-3.5 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-zinc-500">
                    <div className="flex justify-center">
                      <div className="h-6 w-6 animate-spin rounded-full border-2 border-purple-500 border-t-transparent" />
                    </div>
                  </td>
                </tr>
              ) : filteredRecords.length > 0 ? (
                filteredRecords.map((r) => {
                  const checkInFormatted = r.checkInTime
                    ? new Date(r.checkInTime).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "—";

                  const checkOutFormatted = r.checkOutTime
                    ? new Date(r.checkOutTime).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : r.checkInTime
                    ? "In Progress..."
                    : "—";

                  return (
                    <tr key={r.id} className="hover:bg-zinc-800/40 transition-colors">
                      {viewMode === "MASTER_LIST" && (
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            {r.user?.profile?.avatarUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={r.user.profile.avatarUrl}
                                alt={r.user.profile.fullName}
                                className="h-8 w-8 rounded-xl object-cover ring-1 ring-purple-500/30"
                              />
                            ) : (
                              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-600/30 text-xs font-bold text-purple-300 uppercase">
                                {(r.user?.profile?.fullName || r.user?.email || "U").substring(0, 2)}
                              </div>
                            )}
                            <div>
                              <p className="font-semibold text-white">
                                {r.user?.profile?.fullName || r.user?.email}
                              </p>
                              <span className="font-mono text-[10px] text-zinc-400">
                                {r.user?.employeeId} &bull; {r.user?.profile?.department || "General"}
                              </span>
                            </div>
                          </div>
                        </td>
                      )}

                      <td className="px-6 py-4 font-mono font-medium text-zinc-200">{r.date}</td>

                      <td className="px-6 py-4 text-zinc-200">
                        <span className="rounded bg-zinc-900 px-2 py-1 font-mono text-[11px] border border-zinc-800">
                          {checkInFormatted}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-zinc-200">
                        <span className="rounded bg-zinc-900 px-2 py-1 font-mono text-[11px] border border-zinc-800">
                          {checkOutFormatted}
                        </span>
                      </td>

                      <td className="px-6 py-4 font-semibold text-zinc-100">
                        {r.workHours ? `${r.workHours} hrs` : "0 hrs"}
                      </td>

                      <td className="px-6 py-4">
                        {r.extraHours > 0 ? (
                          <span className="font-bold text-indigo-400">+{r.extraHours} hrs</span>
                        ) : (
                          <span className="text-zinc-500">0.0 hrs</span>
                        )}
                      </td>

                      <td className="px-6 py-4">
                        <StatusBadge status={r.status} size="sm" />
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-zinc-500">
                    No attendance logs found for the selected criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}