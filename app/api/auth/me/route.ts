import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSessionFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const today = new Date().toISOString().split("T")[0];

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      include: {
        profile: true,
        salaryStructure: true,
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
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const todayAttendance = user.attendance[0] || null;
    const isApprovedLeaveToday = user.leaves.length > 0;

    let liveStatus: "PRESENT" | "ABSENT" | "ON_LEAVE" = "ABSENT";
    if (isApprovedLeaveToday) {
      liveStatus = "ON_LEAVE";
    } else if (todayAttendance?.checkInTime && !todayAttendance.checkOutTime) {
      liveStatus = "PRESENT";
    } else if (todayAttendance?.checkInTime && todayAttendance.checkOutTime) {
      liveStatus = "PRESENT";
    }

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        employeeId: user.employeeId,
        role: user.role,
        profile: user.profile,
        todayAttendance,
        isApprovedLeaveToday,
        liveStatus,
        salaryStructure: ["ADMIN", "HR"].includes(user.role) ? user.salaryStructure : null,
      },
    });
  } catch (error) {
    console.error("Auth Me API Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}