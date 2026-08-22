import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { hashPassword, getSessionFromRequest } from "@/lib/auth";
import { registerSchema } from "@/lib/validators";
import { generateEmployeeId } from "@/lib/employeeId";
import { computeSalary } from "@/lib/salary";

export async function POST(req: NextRequest) {
  try {
    const session = await getSessionFromRequest(req);
    const userCount = await prisma.user.count();
    if (userCount > 0 && (!session || !["ADMIN", "HR"].includes(session.role))) {
      return NextResponse.json(
        { error: "Access denied. Only Admins and HR can register new employees." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Check if email already exists
    const existing = await prisma.user.findUnique({
      where: { email: data.email.toLowerCase().trim() },
    });

    if (existing) {
      return NextResponse.json(
        { error: "An employee with this email already exists." },
        { status: 409 }
      );
    }

    // Auto-generate employee ID
    const totalUsers = await prisma.user.count();
    const nextSerial = totalUsers + 1;
    const generatedEmpId = generateEmployeeId({
      company: data.company,
      fullName: data.fullName,
      year: new Date().getFullYear(),
      serial: nextSerial,
    });

    const passwordHash = await hashPassword(data.password);
    const salary = computeSalary(data.monthlyWage);

    const newUser = await prisma.user.create({
      data: {
        email: data.email.toLowerCase().trim(),
        employeeId: generatedEmpId,
        passwordHash,
        role: data.role,
        profile: {
          create: {
            fullName: data.fullName.trim(),
            company: data.company.trim(),
            department: data.department.trim(),
            jobTitle: data.jobTitle.trim(),
            phone: data.phone?.trim() || null,
            managerName: data.managerName?.trim() || null,
          },
        },
        salaryStructure: {
          create: {
            monthlyWage: salary.monthlyWage,
            basicSalary: salary.earnings.basicSalary,
            hra: salary.earnings.hra,
            standardAllowance: salary.earnings.standardAllowance,
            performanceBonus: salary.earnings.performanceBonus,
            lta: salary.earnings.lta,
            fixedAllowance: salary.earnings.fixedAllowance,
            pfEmployee: salary.deductions.pfEmployee,
            pfEmployer: salary.deductions.pfEmployer,
            professionalTax: salary.deductions.professionalTax,
            netSalary: salary.netSalary,
            workingDays: salary.workingDays,
            effectiveDate: new Date().toISOString().split("T")[0],
          },
        },
      },
      include: {
        profile: true,
        salaryStructure: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Employee registered successfully",
        employee: {
          id: newUser.id,
          email: newUser.email,
          employeeId: newUser.employeeId,
          role: newUser.role,
          profile: newUser.profile,
          salaryStructure: newUser.salaryStructure,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Register API Error:", error);
    return NextResponse.json(
      { error: "Failed to register employee" },
      { status: 500 }
    );
  }
}