import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSessionFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!["ADMIN", "HR"].includes(session.role)) {
      return NextResponse.json(
        { error: "Forbidden: Payroll data is restricted to Admin and HR." },
        { status: 403 }
      );
    }

    const payrollList = await prisma.salaryStructure.findMany({
      include: {
        user: {
          select: {
            id: true,
            email: true,
            employeeId: true,
            role: true,
            profile: {
              select: {
                fullName: true,
                avatarUrl: true,
                department: true,
                jobTitle: true,
                company: true,
                bankName: true,
                accountNumber: true,
                panNumber: true,
              },
            },
          },
        },
      },
      orderBy: { monthlyWage: "desc" },
    });

    const totalMonthlyWage = payrollList.reduce((acc, p) => acc + p.monthlyWage, 0);
    const totalNetDisbursement = payrollList.reduce((acc, p) => acc + p.netSalary, 0);
    const totalPfEmployee = payrollList.reduce((acc, p) => acc + p.pfEmployee, 0);
    const totalPfEmployer = payrollList.reduce((acc, p) => acc + p.pfEmployer, 0);
    const totalHra = payrollList.reduce((acc, p) => acc + p.hra, 0);

    return NextResponse.json({
      payrollList,
      summary: {
        totalEmployees: payrollList.length,
        totalMonthlyWage,
        totalNetDisbursement,
        totalPfEmployee,
        totalPfEmployer,
        totalHra,
      },
    });
  } catch (error) {
    console.error("Payroll List API Error:", error);
    return NextResponse.json({ error: "Failed to fetch payroll data" }, { status: 500 });
  }
}