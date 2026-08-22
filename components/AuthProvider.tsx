"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export interface UserProfile {
  id: string;
  userId: string;
  fullName: string;
  company: string;
  department: string;
  jobTitle: string;
  phone?: string | null;
  avatarUrl?: string | null;
  managerName?: string | null;
  dateOfBirth?: string | null;
  address?: string | null;
  bankName?: string | null;
  accountNumber?: string | null;
  ifscCode?: string | null;
  panNumber?: string | null;
  uanNumber?: string | null;
  aboutMe?: string | null;
  skills?: string | null;
  experience?: string | null;
  education?: string | null;
}

export interface UserData {
  id: string;
  email: string;
  employeeId: string;
  role: "ADMIN" | "HR" | "EMPLOYEE";
  profile: UserProfile | null;
  todayAttendance?: {
    id: string;
    date: string;
    checkInTime?: string | null;
    checkOutTime?: string | null;
    workHours: number;
    extraHours: number;
    status: string;
  } | null;
  isApprovedLeaveToday?: boolean;
  liveStatus: "PRESENT" | "ABSENT" | "ON_LEAVE";
  salaryStructure?: unknown;
}

interface AuthContextType {
  user: UserData | null;
  loading: boolean;
  checkInTime: string | null;
  isCheckedIn: boolean;
  isOnLeave: boolean;
  refreshUser: () => Promise<void>;
  checkIn: () => Promise<void>;
  checkOut: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchCurrentUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  const isCheckedIn = !!(
    user?.todayAttendance?.checkInTime && !user.todayAttendance.checkOutTime
  );

  const isOnLeave = !!user?.isApprovedLeaveToday;

  const checkInTime = user?.todayAttendance?.checkInTime
    ? new Date(user.todayAttendance.checkInTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  const checkIn = async () => {
    try {
      const res = await fetch("/api/attendance/check-in", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        toast.success("Checked in successfully!", {
          description: `Timestamp: ${new Date().toLocaleTimeString()}`,
        });
        await fetchCurrentUser();
      } else {
        toast.error(data.error || "Failed to check in");
      }
    } catch {
      toast.error("Network error while checking in");
    }
  };

  const checkOut = async () => {
    try {
      const res = await fetch("/api/attendance/check-out", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        toast.success("Checked out successfully!", {
          description: data.message,
        });
        await fetchCurrentUser();
      } else {
        toast.error(data.error || "Failed to check out");
      }
    } catch {
      toast.error("Network error while checking out");
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      toast.info("Logged out successfully");
      router.push("/login");
    } catch {
      toast.error("Error during logout");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        checkInTime,
        isCheckedIn,
        isOnLeave,
        refreshUser: fetchCurrentUser,
        checkIn,
        checkOut,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}