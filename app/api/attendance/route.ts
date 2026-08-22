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
    const dateParam = searchParams.get("date"); // YYYY-MM-DD
    const monthParam = searchParams.get("month"); // YYYY-MM
    const requestedUserId = searchParams.get("userId");
    const isAdminOrHr = ["ADMIN", "HR"].includes(session.role);

    // If regular employee, strictly restrict to their own records
    const targetUserId = !isAdminOrHr ? session.userId : (requestedUserId || null);

    const whereClause: Record<string, unknown> = {};

    if (targetUserId) {
      whereClause.userId = targetUserId;
    }

    if (dateParam) {
      whereClause.date = dateParam;
    } else if (monthParam) {
      whereClause.date = { startsWith: monthParam };
    }

    const attendanceRecords = await prisma.attendance.findMany({
      where: whereClause,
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
              },
            },
          },
        },
      },
      orderBy: { date: "desc" },
    });

    // Summary statistics computation
    const totalRecords = attendanceRecords.length;
    const presentCount = attendanceRecords.filter((r) => r.status === "PRESENT").length;
    const leaveCount = attendanceRecords.filter((r) => r.status === "ON_LEAVE").length;
    const absentCount = attendanceRecords.filter((r) => r.status === "ABSENT").length;
    const halfDayCount = attendanceRecords.filter((r) => r.status === "HALF_DAY").length;
    const totalWorkHours = attendanceRecords.reduce((acc, r) => acc + (r.workHours || 0), 0);
    const totalExtraHours = attendanceRecords.reduce((acc, r) => acc + (r.extraHours || 0), 0);

    return NextResponse.json({
      records: attendanceRecords,
      stats: {
        totalRecords,
        presentCount,
        leaveCount,
        absentCount,
        halfDayCount,
        totalWorkHours: Math.round(totalWorkHours * 10) / 10,
        totalExtraHours: Math.round(totalExtraHours * 10) / 10,
        workingDaysStandard: 22,
      },
      isAdminOrHr,
    });
  } catch (error) {
    console.error("Attendance API Error:", error);
    return NextResponse.json({ error: "Failed to fetch attendance logs" }, { status: 500 });
  }
}