"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import EmployeeCard, { EmployeeDirectoryItem } from "@/components/EmployeeCard";
import EmployeeDetailModal from "@/components/EmployeeDetailModal";
import {
  Users,
  Search,
  Plus,
  Filter,
  Sparkles,
  RefreshCw,
  Building,
  UserCheck,
  Plane,
  XCircle,
} from "lucide-react";

export default function EmployeesDirectoryPage() {
  const { user } = useAuth();
  const [employees, setEmployees] = useState<EmployeeDirectoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeDirectoryItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/employees");
      if (res.ok) {
        const data = await res.json();
        setEmployees(data.employees || []);
      }
    } catch (e) {
      console.error("Failed to fetch employees", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  // Extract unique departments for filter chips
  const departments = useMemo(() => {
    const set = new Set<string>();
    employees.forEach((e) => {
      if (e.profile?.department) set.add(e.profile.department);
    });
    return ["All", ...Array.from(set)];
  }, [employees]);

  // Filtered employees
  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchDept =
        selectedDepartment === "All" || emp.profile?.department === selectedDepartment;
      const query = searchQuery.toLowerCase().trim();
      const matchQuery =
        !query ||
        emp.profile?.fullName.toLowerCase().includes(query) ||
        emp.email.toLowerCase().includes(query) ||
        emp.employeeId.toLowerCase().includes(query) ||
        emp.profile?.jobTitle.toLowerCase().includes(query) ||
        emp.profile?.department.toLowerCase().includes(query);

      return matchDept && matchQuery;
    });
  }, [employees, selectedDepartment, searchQuery]);

  // Metrics summary
  const presentCount = employees.filter((e) => e.status === "PRESENT").length;
  const leaveCount = employees.filter((e) => e.status === "ON_LEAVE").length;
  const absentCount = employees.filter((e) => e.status === "ABSENT").length;

  const isAdminOrHr = user ? ["ADMIN", "HR"].includes(user.role) : false;

  const handleCardClick = (emp: EmployeeDirectoryItem) => {
    setSelectedEmployee(emp);
    setModalOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Banner & Metric Chips */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white">Employee Directory</h1>
              <p className="text-xs text-zinc-400">
                Live roster, organizational structure, and real-time attendance status.
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Status Quick Counters */}
          <div className="flex items-center space-x-2 rounded-xl border border-zinc-800 bg-[#18181b] px-3 py-1.5 text-xs text-zinc-300">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="h-2 w-2 rounded-full bg-[#22c55e] animate-pulse" />
              {presentCount} Present
            </span>
            <span className="text-zinc-600">&bull;</span>
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <Plane className="h-3 w-3" />
              {leaveCount} On Leave
            </span>
            <span className="text-zinc-600">&bull;</span>
            <span className="flex items-center gap-1.5 text-red-400 font-semibold">
              <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
              {absentCount} Absent
            </span>
          </div>

          {isAdminOrHr && (
            <Link
              href="/signup"
              className="flex items-center space-x-1.5 rounded-xl bg-purple-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-purple-900/40 hover:bg-purple-500 active:scale-95 transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>NEW EMPLOYEE</span>
            </Link>
          )}

          <button
            onClick={fetchEmployees}
            className="rounded-xl border border-zinc-800 bg-[#18181b] p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            title="Refresh Directory"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-purple-400" : ""}`} />
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, ID, job title, or email..."
            className="w-full rounded-xl border border-zinc-800 bg-[#18181b] py-2.5 pl-10 pr-4 text-xs text-zinc-100 placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
          />
        </div>

        {/* Department Badges Filter */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0">
          <Filter className="h-3.5 w-3.5 text-zinc-500 shrink-0 hidden sm:block" />
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDepartment(dept)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all ${
                selectedDepartment === dept
                  ? "bg-purple-600 text-white shadow-md shadow-purple-900/40"
                  : "bg-[#18181b] text-zinc-400 border border-zinc-800 hover:bg-zinc-800 hover:text-zinc-200"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Employees Grid */}
      <div className="mt-8">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-56 rounded-2xl border border-zinc-800/80 bg-[#18181b]/50 p-5 animate-pulse"
              />
            ))}
          </div>
        ) : filteredEmployees.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEmployees.map((emp) => (
              <EmployeeCard
                key={emp.id}
                employee={emp}
                onClick={() => handleCardClick(emp)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-800 bg-[#18181b]/40 py-16 text-center">
            <Users className="mx-auto h-12 w-12 text-zinc-600" />
            <h3 className="mt-3 text-base font-semibold text-zinc-300">No employees found</h3>
            <p className="mt-1 text-xs text-zinc-500">
              Try adjusting your search query or department filter.
            </p>
          </div>
        )}
      </div>

      {/* Employee Detail Modal */}
      <EmployeeDetailModal
        employee={selectedEmployee}
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedEmployee(null);
        }}
        canViewSalary={isAdminOrHr}
        salaryStructure={selectedEmployee?.salaryStructure || null}
      />
    </div>
  );
}