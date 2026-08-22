"use client";

import React from "react";
import { formatINR, computeSalary } from "@/lib/salary";
import { DollarSign, ShieldCheck, Wallet, PieChart, Info, Building2 } from "lucide-react";

interface SalaryBreakdownCardProps {
  monthlyWage: number;
  workingDays?: number;
  readOnly?: boolean;
}

export default function SalaryBreakdownCard({
  monthlyWage,
  workingDays = 22,
}: SalaryBreakdownCardProps) {
  const breakdown = computeSalary(monthlyWage, workingDays);

  return (
    <div className="space-y-6">
      {/* Top Banner KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-4 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Monthly Gross Wage</span>
            <DollarSign className="h-4 w-4 text-purple-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">{formatINR(breakdown.monthlyWage)}</p>
          <span className="text-[11px] text-zinc-400">Annual CTC: {formatINR(breakdown.annualWage)}</span>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-4 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Net Monthly Take-Home</span>
            <Wallet className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-emerald-400">
            {formatINR(breakdown.netSalary)}
          </p>
          <span className="text-[11px] text-zinc-400">After PF & Professional Tax deductions</span>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-4 shadow-sm">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Total Deductions</span>
            <ShieldCheck className="h-4 w-4 text-red-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-red-400">
            {formatINR(breakdown.deductions.totalDeductions)}
          </p>
          <span className="text-[11px] text-zinc-400">PF + PT Deductions</span>
        </div>
      </div>

      {/* Itemized Grid: Earnings vs Deductions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Earnings Section */}
        <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-5 shadow-sm">
          <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3">
            <PieChart className="h-5 w-5 text-purple-400" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
              Earnings & Allowances
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
              <div>
                <p className="text-xs font-medium text-zinc-200">Basic Salary</p>
                <span className="text-[10px] text-zinc-400">50% of Monthly Wage</span>
              </div>
              <span className="font-semibold text-zinc-100 text-sm">
                {formatINR(breakdown.earnings.basicSalary)}
              </span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
              <div>
                <p className="text-xs font-medium text-zinc-200">House Rent Allowance (HRA)</p>
                <span className="text-[10px] text-zinc-400">50% of Basic Salary</span>
              </div>
              <span className="font-semibold text-zinc-100 text-sm">
                {formatINR(breakdown.earnings.hra)}
              </span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
              <div>
                <p className="text-xs font-medium text-zinc-200">Standard Allowance</p>
                <span className="text-[10px] text-zinc-400">Statutory Standard Allowance</span>
              </div>
              <span className="font-semibold text-zinc-100 text-sm">
                {formatINR(breakdown.earnings.standardAllowance)}
              </span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
              <div>
                <p className="text-xs font-medium text-zinc-200">Performance Bonus</p>
                <span className="text-[10px] text-zinc-400">8.33% of Basic Salary</span>
              </div>
              <span className="font-semibold text-zinc-100 text-sm">
                {formatINR(breakdown.earnings.performanceBonus)}
              </span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
              <div>
                <p className="text-xs font-medium text-zinc-200">Leave Travel Allowance (LTA)</p>
                <span className="text-[10px] text-zinc-400">8.33% of Basic Salary</span>
              </div>
              <span className="font-semibold text-zinc-100 text-sm">
                {formatINR(breakdown.earnings.lta)}
              </span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
              <div>
                <p className="text-xs font-medium text-zinc-200">Fixed Allowance</p>
                <span className="text-[10px] text-zinc-400">Balancing Wage Component</span>
              </div>
              <span className="font-semibold text-zinc-100 text-sm">
                {formatINR(breakdown.earnings.fixedAllowance)}
              </span>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-bold text-purple-300">Total Gross Salary</span>
              <span className="text-base font-bold text-white">
                {formatINR(breakdown.earnings.totalGrossSalary)}
              </span>
            </div>
          </div>
        </div>

        {/* Deductions & Statutory Section */}
        <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-5 shadow-sm">
          <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3">
            <Building2 className="h-5 w-5 text-red-400" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
              Deductions & Contributions
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
              <div>
                <p className="text-xs font-medium text-zinc-200">Provident Fund (Employee EPF)</p>
                <span className="text-[10px] text-zinc-400">12% of Basic Salary</span>
              </div>
              <span className="font-semibold text-red-400 text-sm">
                - {formatINR(breakdown.deductions.pfEmployee)}
              </span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
              <div>
                <p className="text-xs font-medium text-zinc-200">Professional Tax (PT)</p>
                <span className="text-[10px] text-zinc-400">State Statutory Tax</span>
              </div>
              <span className="font-semibold text-red-400 text-sm">
                - {formatINR(breakdown.deductions.professionalTax)}
              </span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
              <div>
                <p className="text-xs font-medium text-zinc-200">PF Employer Contribution</p>
                <span className="text-[10px] text-zinc-400">12% of Basic (Company Contribution)</span>
              </div>
              <span className="font-semibold text-zinc-400 text-sm">
                {formatINR(breakdown.deductions.pfEmployer)}
              </span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/60">
              <div>
                <p className="text-xs font-medium text-zinc-200">Standard Working Days</p>
                <span className="text-[10px] text-zinc-400">Monthly Billing Base</span>
              </div>
              <span className="font-semibold text-zinc-200 text-sm">
                {breakdown.workingDays} Days / Month
              </span>
            </div>

            <div className="mt-6 rounded-xl bg-purple-950/30 border border-purple-500/20 p-4">
              <div className="flex items-start space-x-2">
                <Info className="h-4 w-4 text-purple-400 mt-0.5 shrink-0" />
                <p className="text-xs text-purple-200/90 leading-relaxed">
                  Formula Engine conforms to Dayflow HR payroll specifications. Fixed Allowance adjusts
                  dynamically to balance with the configured gross monthly wage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}