import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSessionFromRequest } from "@/lib/auth";
import { updateLeaveSchema } from "@/lib/validators";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!["ADMIN", "HR"].includes(session.role)) {
      return NextResponse.json(
        { error: "Forbidden: Only Admin or HR can review leave requests." },
        { status: 403 }
      );
    }

    const { id } = await params;
    const body = await req.json();
    const parsed = updateLeaveSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { status, reviewerComments } = parsed.data;

    const existing = await prisma.leaveRequest.findUnique({
      where: { id },
      include: { user: { include: { profile: true } } },
    });

    if (!existing) {
      return NextResponse.json({ error: "Leave request not found" }, { status: 404 });
    }

    const reviewerName = session.fullName ? `${session.fullName} (${session.role})` : session.role;

    const updated = await prisma.leaveRequest.update({
      where: { id },
      data: {
        status,
        reviewerComments: reviewerComments?.trim() || null,
        reviewedBy: reviewerName,
      },
    });

    // If approved, update attendance records for the leave date range
    if (status === "APPROVED") {
      const today = new Date().toISOString().split("T")[0];
      if (existing.startDate <= today && existing.endDate >= today) {
        await prisma.attendance.upsert({
          where: {
            userId_date: {
              userId: existing.userId,
              date: today,
            },
          },
          update: {
            status: "ON_LEAVE",
            workHours: 0,
            extraHours: 0,
          },
          create: {
            userId: existing.userId,
            date: today,
            status: "ON_LEAVE",
            workHours: 0,
            extraHours: 0,
          },
        });
      }
    }

    return NextResponse.json({
      success: true,
      message: `Leave request ${status.toLowerCase()} successfully.`,
      leave: updated,
    });
  } catch (error) {
    console.error("Review Leave API Error:", error);
    return NextResponse.json({ error: "Failed to update leave request" }, { status: 500 });
  }
}