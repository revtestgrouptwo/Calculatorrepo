export function calculateMonthlyPayment(principal: number, annualRate: number, termMonths: number) {
  const monthlyRate = annualRate / 100 / 12;
  if (monthlyRate === 0) return principal / termMonths;
  return (principal * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / (Math.pow(1 + monthlyRate, termMonths) - 1);
}

export function money(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export function isOverdue(nextDueDate: string, balance: number) {
  return balance > 0 && new Date(nextDueDate) < new Date();
}
