/**
 * Utilitas untuk menghitung simulasi KPR (Kredit Pemilikan Rumah).
 * Menggunakan rumus anuitas untuk perhitungan angsuran bulanan.
 */
export interface MortgageResult {
  monthlyInstallment: number;
  totalLoan: number;
  totalInterest: number;
  totalPayment: number;
}

export const calculateMortgage = (
  propertyPrice: number,
  downPaymentPercent: number,
  tenorYears: number,
  annualInterestRate: number = 5
): MortgageResult => {
  const downPayment = (downPaymentPercent / 100) * propertyPrice;
  const loanAmount = propertyPrice - downPayment;
  const monthlyInterestRate = annualInterestRate / 100 / 12;
  const totalMonths = tenorYears * 12;

  const monthlyInstallment = 
    loanAmount * 
    (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalMonths)) / 
    (Math.pow(1 + monthlyInterestRate, totalMonths) - 1);

  return {
    monthlyInstallment: Math.round(monthlyInstallment),
    totalLoan: loanAmount,
    totalInterest: Math.round((monthlyInstallment * totalMonths) - loanAmount),
    totalPayment: Math.round(monthlyInstallment * totalMonths),
  };
};

/**
 * Mencari Down Payment (DP) optimal berdasarkan target angsuran bulanan.
 */
export const findOptimalDP = (
  propertyPrice: number,
  targetMonthly: number,
  tenorYears: number,
  annualInterestRate: number = 5
): number => {
  const monthlyInterestRate = annualInterestRate / 100 / 12;
  const totalMonths = tenorYears * 12;

  // Rumus P (Loan Amount) dari Angsuran: P = M / [ (r * (1 + r)^n) / ((1 + r)^n - 1) ]
  const factor = (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalMonths)) / 
                 (Math.pow(1 + monthlyInterestRate, totalMonths) - 1);
  
  const neededLoan = targetMonthly / factor;
  const neededDP = propertyPrice - neededLoan;
  
  const dpPercent = (neededDP / propertyPrice) * 100;
  
  return Math.max(5, Math.round(dpPercent)); // Minimal DP 5% sesuai regulasi umum
};
