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

    // Check if user already has an active check-in today
    const existing = await prisma.attendance.findUnique({
      where: {
        userId_date: {
          userId: session.userId,
          date: today,
        },
      },
    });

    if (existing && existing.checkInTime && !existing.checkOutTime) {
      return NextResponse.json({
        success: true,
        message: "Already checked in today",
        attendance: existing,
      });
    }

    const record = await prisma.attendance.upsert({
      where: {
        userId_date: {
          userId: session.userId,
          date: today,
        },
      },
      update: {
        checkInTime: now,
        checkOutTime: null,
        status: "PRESENT",
        workHours: 0,
        extraHours: 0,
      },
      create: {
        userId: session.userId,
        date: today,
        checkInTime: now,
        status: "PRESENT",
        workHours: 0,
        extraHours: 0,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Checked in successfully",
      attendance: record,
    });
  } catch (error) {
    console.error("Check-in API Error:", error);
    return NextResponse.json({ error: "Failed to check in" }, { status: 500 });
  }
}