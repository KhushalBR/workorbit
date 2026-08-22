import { z } from "zod";

export const loginSchema = z.object({
  identifier: z.string().min(1, "Email or Employee ID is required").trim(),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z.object({
  company: z.string().min(2, "Company name must be at least 2 characters").default("Dayflow"),
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["ADMIN", "HR", "EMPLOYEE"]).default("EMPLOYEE"),
  jobTitle: z.string().min(2, "Job title is required").default("Software Engineer"),
  department: z.string().min(2, "Department is required").default("Engineering"),
  monthlyWage: z.number().min(0, "Monthly wage cannot be negative").default(50000),
  managerName: z.string().optional(),
});

export const applyLeaveSchema = z.object({
  leaveType: z.enum(["PAID", "SICK", "UNPAID"]),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Start date must be YYYY-MM-DD"),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "End date must be YYYY-MM-DD"),
  daysCount: z.number().min(0.5, "Days count must be at least 0.5").default(1),
  reason: z.string().min(3, "Reason must be at least 3 characters"),
});

export const updateLeaveSchema = z.object({
  status: z.enum(["APPROVED", "REJECTED"]),
  reviewerComments: z.string().optional(),
});

export const updateProfileSchema = z.object({
  fullName: z.string().min(2).optional(),
  company: z.string().min(2).optional(),
  department: z.string().min(2).optional(),
  jobTitle: z.string().min(2).optional(),
  phone: z.string().nullable().optional(),
  managerName: z.string().nullable().optional(),
  dateOfBirth: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  bankName: z.string().nullable().optional(),
  accountNumber: z.string().nullable().optional(),
  ifscCode: z.string().nullable().optional(),
  panNumber: z.string().nullable().optional(),
  uanNumber: z.string().nullable().optional(),
  aboutMe: z.string().nullable().optional(),
  skills: z.string().nullable().optional(),
  experience: z.string().nullable().optional(),
  education: z.string().nullable().optional(),
  avatarUrl: z.string().nullable().optional(),
});

export const updatePayrollSchema = z.object({
  monthlyWage: z.number().min(0, "Monthly wage must be non-negative"),
  workingDays: z.number().min(1).max(31).default(22),
});
