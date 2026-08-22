import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSessionFromRequest } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const today = new Date().toISOString().split("T")[0];
    const now = new Date();

    const existing = await prisma.attendance.findUnique({
      where: {
        userId_date: {
          userId: session.userId,
          date: today,
        },
      },
    });

    if (!existing || !existing.checkInTime) {
      return NextResponse.json(
        { error: "No check-in record found for today. Please check in first." },
        { status: 400 }
      );
    }

    const checkInDate = new Date(existing.checkInTime);
    const diffMs = Math.max(0, now.getTime() - checkInDate.getTime());
    const hours = diffMs / (1000 * 60 * 60);
    const workHours = Math.round(hours * 10) / 10;
    const extraHours = Math.max(0, Math.round((workHours - 8.0) * 10) / 10);
    const status = workHours < 4 ? "HALF_DAY" : "PRESENT";

    const record = await prisma.attendance.update({
      where: { id: existing.id },
      data: {
        checkOutTime: now,
        workHours,
        extraHours,
        status,
      },
    });

    return NextResponse.json({
      success: true,
      message: `Checked out successfully. Work hours: ${workHours}h (Extra: ${extraHours}h)`,
      attendance: record,
    });
  } catch (error) {
    console.error("Check-out API Error:", error);
    return NextResponse.json({ error: "Failed to check out" }, { status: 500 });
  }
}