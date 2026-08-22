import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSessionFromRequest } from "@/lib/auth";
import { updateProfileSchema } from "@/lib/validators";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const employee = await prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        salaryStructure: true,
        attendance: {
          orderBy: { date: "desc" },
          take: 30,
        },
        leaves: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!employee) {
      return NextResponse.json({ error: "Employee not found" }, { status: 404 });
    }

    // Role check: Only ADMIN and HR can view salary info
    const canViewSalary = ["ADMIN", "HR"].includes(session.role);

    return NextResponse.json({
      employee: {
        id: employee.id,
        email: employee.email,
        employeeId: employee.employeeId,
        role: employee.role,
        profile: employee.profile,
        salaryStructure: canViewSalary ? employee.salaryStructure : null,
        attendance: employee.attendance,
        leaves: employee.leaves,
      },
      canViewSalary,
      isSelf: session.userId === employee.id,
    });
  } catch (error) {
    console.error("Employee Detail API Error:", error);
    return NextResponse.json({ error: "Failed to fetch employee details" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const isSelf = session.userId === id;
    const isAdminOrHr = ["ADMIN", "HR"].includes(session.role);

    if (!isSelf && !isAdminOrHr) {
      return NextResponse.json(
        { error: "Forbidden: You can only update your own profile." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const updatedProfile = await prisma.profile.upsert({
      where: { userId: id },
      update: {
        ...(data.fullName !== undefined && { fullName: data.fullName }),
        ...(data.company !== undefined && { company: data.company }),
        ...(data.department !== undefined && { department: data.department }),
        ...(data.jobTitle !== undefined && { jobTitle: data.jobTitle }),
        ...(data.phone !== undefined && { phone: data.phone }),
        ...(data.dateOfBirth !== undefined && { dateOfBirth: data.dateOfBirth }),
        ...(data.address !== undefined && { address: data.address }),
        ...(data.bankName !== undefined && { bankName: data.bankName }),
        ...(data.accountNumber !== undefined && { accountNumber: data.accountNumber }),
        ...(data.ifscCode !== undefined && { ifscCode: data.ifscCode }),
        ...(data.panNumber !== undefined && { panNumber: data.panNumber }),
        ...(data.uanNumber !== undefined && { uanNumber: data.uanNumber }),
        ...(data.aboutMe !== undefined && { aboutMe: data.aboutMe }),
        ...(data.skills !== undefined && { skills: data.skills }),
        ...(data.experience !== undefined && { experience: data.experience }),
        ...(data.education !== undefined && { education: data.education }),
        ...(data.avatarUrl !== undefined && { avatarUrl: data.avatarUrl }),
        ...(data.managerName !== undefined && { managerName: data.managerName }),
      },
      create: {
        userId: id,
        fullName: data.fullName || "Employee",
        company: data.company || "Dayflow",
        department: data.department || "Engineering",
        jobTitle: data.jobTitle || "Engineer",
        phone: data.phone || null,
        dateOfBirth: data.dateOfBirth || null,
        address: data.address || null,
        bankName: data.bankName || null,
        accountNumber: data.accountNumber || null,
        ifscCode: data.ifscCode || null,
        panNumber: data.panNumber || null,
        uanNumber: data.uanNumber || null,
        aboutMe: data.aboutMe || null,
        skills: data.skills || null,
        experience: data.experience || null,
        education: data.education || null,
        avatarUrl: data.avatarUrl || null,
        managerName: data.managerName || null,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully",
      profile: updatedProfile,
    });
  } catch (error) {
    console.error("Profile Update API Error:", error);
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}