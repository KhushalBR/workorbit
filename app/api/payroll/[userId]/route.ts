import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSessionFromRequest } from "@/lib/auth";
import { updatePayrollSchema } from "@/lib/validators";
import { computeSalary } from "@/lib/salary";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!["ADMIN", "HR"].includes(session.role)) {
      return NextResponse.json(
        { error: "Forbidden: Only Admin and HR can update salary structures." },
        { status: 403 }
      );
    }

    const { userId } = await params;
    const body = await req.json();
    const parsed = updatePayrollSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { monthlyWage, workingDays } = parsed.data;
    const computed = computeSalary(monthlyWage, workingDays);

    const updated = await prisma.salaryStructure.upsert({
      where: { userId },
      update: {
        monthlyWage: computed.monthlyWage,
        basicSalary: computed.earnings.basicSalary,
        hra: computed.earnings.hra,
        standardAllowance: computed.earnings.standardAllowance,
        performanceBonus: computed.earnings.performanceBonus,
        lta: computed.earnings.lta,
        fixedAllowance: computed.earnings.fixedAllowance,
        pfEmployee: computed.deductions.pfEmployee,
        pfEmployer: computed.deductions.pfEmployer,
        professionalTax: computed.deductions.professionalTax,
        netSalary: computed.netSalary,
        workingDays: computed.workingDays,
        effectiveDate: new Date().toISOString().split("T")[0],
      },
      create: {
        userId,
        monthlyWage: computed.monthlyWage,
        basicSalary: computed.earnings.basicSalary,
        hra: computed.earnings.hra,
        standardAllowance: computed.earnings.standardAllowance,
        performanceBonus: computed.earnings.performanceBonus,
        lta: computed.earnings.lta,
        fixedAllowance: computed.earnings.fixedAllowance,
        pfEmployee: computed.deductions.pfEmployee,
        pfEmployer: computed.deductions.pfEmployer,
        professionalTax: computed.deductions.professionalTax,
        netSalary: computed.netSalary,
        workingDays: computed.workingDays,
        effectiveDate: new Date().toISOString().split("T")[0],
      },
    });

    return NextResponse.json({
      success: true,
      message: "Salary structure updated successfully",
      salaryStructure: updated,
    });
  } catch (error) {
    console.error("Update Payroll API Error:", error);
    return NextResponse.json({ error: "Failed to update payroll" }, { status: 500 });
  }
}