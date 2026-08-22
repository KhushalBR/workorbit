/**
 * Salary Computation Engine for Dayflow HRMS
 * Complies with Indian Payroll & Tax Structure Specifications
 */

export interface SalaryBreakdown {
  monthlyWage: number;
  annualWage: number;
  earnings: {
    basicSalary: number;
    hra: number;
    standardAllowance: number;
    performanceBonus: number;
    lta: number;
    fixedAllowance: number;
    totalGrossSalary: number;
  };
  deductions: {
    pfEmployee: number;
    pfEmployer: number;
    professionalTax: number;
    totalDeductions: number;
  };
  netSalary: number;
  workingDays: number;
}

export function computeSalary(monthlyWage: number, workingDays = 22): SalaryBreakdown {
  const wage = Math.max(0, Number(monthlyWage) || 0);

  // Earnings calculations
  const basicSalary = Math.round(wage * 0.5); // 50% of Monthly Wage
  const hra = Math.round(basicSalary * 0.5); // 50% of Basic Salary
  const standardAllowance = 4167; // Fixed Standard Allowance (₹4,167)
  const performanceBonus = Math.round(basicSalary * 0.0833); // 8.33% of Basic
  const lta = Math.round(basicSalary * 0.0833); // 8.33% of Basic (Leave Travel Allowance)

  // Fixed Allowance is the balancing component
  const computedComponents = basicSalary + hra + standardAllowance + performanceBonus + lta;
  const fixedAllowance = Math.max(0, Math.round(wage - computedComponents));

  const totalGrossSalary = basicSalary + hra + standardAllowance + performanceBonus + lta + fixedAllowance;

  // Deductions calculations
  const pfEmployee = Math.round(basicSalary * 0.12); // 12% of Basic
  const pfEmployer = Math.round(basicSalary * 0.12); // 12% of Basic
  const professionalTax = 200; // Fixed Professional Tax (₹200)
  const totalDeductions = pfEmployee + professionalTax;

  // Net Take-home Pay
  const netSalary = Math.max(0, wage - totalDeductions);
  const annualWage = wage * 12;

  return {
    monthlyWage: wage,
    annualWage,
    earnings: {
      basicSalary,
      hra,
      standardAllowance,
      performanceBonus,
      lta,
      fixedAllowance,
      totalGrossSalary,
    },
    deductions: {
      pfEmployee,
      pfEmployer,
      professionalTax,
      totalDeductions,
    },
    netSalary,
    workingDays,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
