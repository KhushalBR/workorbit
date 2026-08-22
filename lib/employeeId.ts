/**
 * Auto-Generated Employee ID Utility for Dayflow HRMS
 * Format: [Company Code (2 letters)][First 2 letters of First & Last name (4 letters)][YYYY][4-digit Serial]
 * Example: Odoo India (OI), John Doe (JODO), 2026, serial 0001 -> OIJODO20260001
 */

export function extractCompanyCode(companyName: string): string {
  if (!companyName || !companyName.trim()) return "DF";
  const cleaned = companyName.trim().replace(/[^a-zA-Z0-9\s]/g, "");
  const words = cleaned.split(/\s+/).filter(Boolean);

  if (words.length >= 2) {
    return (words[0].substring(0, 1) + words[1].substring(0, 1)).toUpperCase();
  } else if (words.length === 1 && words[0].length >= 2) {
    return words[0].substring(0, 2).toUpperCase();
  } else if (words.length === 1 && words[0].length === 1) {
    return (words[0] + "X").toUpperCase();
  }
  return "DF";
}

export function extractNameCode(fullName: string): string {
  if (!fullName || !fullName.trim()) return "EMPX";
  const cleaned = fullName.trim().replace(/[^a-zA-Z\s]/g, "");
  const words = cleaned.split(/\s+/).filter(Boolean);

  if (words.length >= 2) {
    const firstPart = words[0].substring(0, 2).padEnd(2, "X");
    const lastPart = words[words.length - 1].substring(0, 2).padEnd(2, "X");
    return (firstPart + lastPart).toUpperCase();
  } else if (words.length === 1) {
    const single = words[0];
    if (single.length >= 4) {
      return single.substring(0, 4).toUpperCase();
    } else {
      return single.padEnd(4, "X").toUpperCase();
    }
  }
  return "EMPX";
}

export interface EmployeeIdOptions {
  company: string;
  fullName: string;
  year?: number;
  serial?: number | string;
}

export function generateEmployeeId({
  company,
  fullName,
  year = new Date().getFullYear(),
  serial = 1,
}: EmployeeIdOptions): string {
  const compCode = extractCompanyCode(company);
  const nameCode = extractNameCode(fullName);
  const yearCode = String(year);
  const serialNumber = typeof serial === "number" ? serial : parseInt(serial, 10) || 1;
  const serialCode = String(serialNumber).padStart(4, "0");

  return `${compCode}${nameCode}${yearCode}${serialCode}`;
}

export function previewEmployeeId(company: string, fullName: string, nextSerial = 1): string {
  return generateEmployeeId({
    company,
    fullName,
    year: new Date().getFullYear(),
    serial: nextSerial,
  });
}
