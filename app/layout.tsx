import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import Navbar from "@/components/Navbar";
import ToastProvider from "@/components/ToastProvider";

export const metadata: Metadata = {
  title: "Dayflow - Human Resource Management System",
  description: "Production-grade HRMS with smart attendance, time-off, and payroll computation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#121212] text-zinc-100 antialiased selection:bg-purple-500 selection:text-white">
        <AuthProvider>
          <ToastProvider />
          <Navbar />
          <main className="min-h-[calc(100vh-65px)]">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}