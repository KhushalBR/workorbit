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
    const statusFilter = searchParams.get("status"); // PENDING | APPROVED | REJECTED
    const isAdminOrHr = ["ADMIN", "HR"].includes(session.role);

    const whereClause: Record<string, unknown> = {};

    if (!isAdminOrHr) {
      whereClause.userId = session.userId;
    }

    if (statusFilter && statusFilter !== "ALL") {
      whereClause.status = statusFilter;
    }

    const leaveRequests = await prisma.leaveRequest.findMany({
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
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    // Compute Leave Balances for the current user
    const userApprovedLeaves = await prisma.leaveRequest.findMany({
      where: {
        userId: session.userId,
        status: "APPROVED",
      },
    });

    const paidLeavesTaken = userApprovedLeaves
      .filter((l) => l.leaveType === "PAID")
      .reduce((acc, l) => acc + l.daysCount, 0);

    const sickLeavesTaken = userApprovedLeaves
      .filter((l) => l.leaveType === "SICK")
      .reduce((acc, l) => acc + l.daysCount, 0);

    const unpaidLeavesTaken = userApprovedLeaves
      .filter((l) => l.leaveType === "UNPAID")
      .reduce((acc, l) => acc + l.daysCount, 0);

    const leaveBalances = {
      paidLeaveTotal: 18,
      paidLeaveAvailable: Math.max(0, 18 - paidLeavesTaken),
      paidLeaveTaken: paidLeavesTaken,
      sickLeaveTotal: 12,
      sickLeaveAvailable: Math.max(0, 12 - sickLeavesTaken),
      sickLeaveTaken: sickLeavesTaken,
      unpaidLeaveTaken: unpaidLeavesTaken,
    };

    return NextResponse.json({
      leaves: leaveRequests,
      leaveBalances,
      isAdminOrHr,
    });
  } catch (error) {
    console.error("Leave List API Error:", error);
    return NextResponse.json({ error: "Failed to fetch leave requests" }, { status: 500 });
  }
}