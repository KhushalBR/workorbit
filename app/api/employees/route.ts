import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSessionFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q") || "";
    const department = searchParams.get("department") || "";
    const today = new Date().toISOString().split("T")[0];

    const employees = await prisma.user.findMany({
      where: {
        AND: [
          department && department !== "All"
            ? { profile: { department: { equals: department } } }
            : {},
          query
            ? {
                OR: [
                  { email: { contains: query } },
                  { employeeId: { contains: query } },
                  { profile: { fullName: { contains: query } } },
                  { profile: { jobTitle: { contains: query } } },
                  { profile: { department: { contains: query } } },
                ],
              }
            : {},
        ],
      },
      include: {
        profile: true,
        attendance: {
          where: { date: today },
        },
        leaves: {
          where: {
            startDate: { lte: today },
            endDate: { gte: today },
            status: "APPROVED",
          },
        },
        salaryStructure: ["ADMIN", "HR"].includes(session.role),
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    // Compute live status for each employee
    const formatted = employees.map((emp) => {
      const todayAtt = emp.attendance[0] || null;
      const onLeave = emp.leaves.length > 0;

      let status: "PRESENT" | "ABSENT" | "ON_LEAVE" = "ABSENT";
      if (onLeave) {
        status = "ON_LEAVE";
      } else if (todayAtt?.checkInTime && !todayAtt.checkOutTime) {
        status = "PRESENT";
      } else if (todayAtt?.checkInTime && todayAtt.checkOutTime) {
        status = "PRESENT";
      }

      return {
        id: emp.id,
        email: emp.email,
        employeeId: emp.employeeId,
        role: emp.role,
        profile: emp.profile,
        todayAttendance: todayAtt,
        status,
        salaryStructure: ["ADMIN", "HR"].includes(session.role) ? emp.salaryStructure : null,
      };
    });

    return NextResponse.json({
      employees: formatted,
      total: formatted.length,
      currentRole: session.role,
    });
  } catch (error) {
    console.error("Employees List API Error:", error);
    return NextResponse.json({ error: "Failed to fetch employees" }, { status: 500 });
  }
}