import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSessionFromRequest } from "@/lib/auth";
import { applyLeaveSchema } from "@/lib/validators";

export async function POST(req: NextRequest) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = applyLeaveSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { leaveType, startDate, endDate, daysCount, reason } = parsed.data;

    // Verify start date is not after end date
    if (new Date(startDate) > new Date(endDate)) {
      return NextResponse.json(
        { error: "Start date cannot be after end date." },
        { status: 400 }
      );
    }

    const leave = await prisma.leaveRequest.create({
      data: {
        userId: session.userId,
        leaveType,
        startDate,
        endDate,
        daysCount,
        reason: reason.trim(),
        status: "PENDING",
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            employeeId: true,
            profile: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: "Leave application submitted successfully",
      leave,
    }, { status: 201 });
  } catch (error) {
    console.error("Apply Leave API Error:", error);
    return NextResponse.json({ error: "Failed to apply for leave" }, { status: 500 });
  }
}