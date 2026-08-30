import { count } from "drizzle-orm";
import { db } from "./index";
import { applications, borrowers, loans, payments } from "./schema";
import { calculateMonthlyPayment } from "@/lib/credit";

export function seedDatabase() {
  const [{ value }] = db.select({ value: count() }).from(borrowers).all();
  if (value > 0) return;

  const now = new Date().toISOString();
  const borrowerRows = db.insert(borrowers).values([
    { name: "Amara Okafor", email: "amara.okafor@example.com", phone: "+1 (415) 555-0134", address: "18 Juniper Street, Oakland, CA", createdAt: now },
    { name: "Jon Bell", email: "jon.bell@example.com", phone: "+1 (312) 555-0188", address: "402 W Monroe Street, Chicago, IL", createdAt: now },
    { name: "Sofia Marin", email: "sofia.marin@example.com", phone: "+1 (206) 555-0116", address: "77 Pine Avenue, Seattle, WA", createdAt: now },
    { name: "Elliot James", email: "elliot.james@example.com", phone: "+1 (512) 555-0172", address: "9 Barton Springs Road, Austin, TX", createdAt: now },
  ]).returning().all();

  const created = db.insert(applications).values([
    { borrowerId: borrowerRows[0].id, requestedAmount: 12000, purpose: "Equipment upgrade", termMonths: 24, status: "pending", createdAt: now },
    { borrowerId: borrowerRows[1].id, requestedAmount: 8500, purpose: "Working capital", termMonths: 18, status: "pending", createdAt: now },
    { borrowerId: borrowerRows[2].id, requestedAmount: 24000, purpose: "Business expansion", termMonths: 36, status: "approved", decisionReason: "Strong repayment history", createdAt: now, decidedAt: now },
    { borrowerId: borrowerRows[3].id, requestedAmount: 6000, purpose: "Vehicle repair", termMonths: 12, status: "declined", decisionReason: "Income verification needed", createdAt: now, decidedAt: now },
  ]).returning().all();

  const principal = 24000;
  const monthlyPayment = calculateMonthlyPayment(principal, 8.5, 36);
  const loan = db.insert(loans).values({ applicationId: created[2].id, borrowerId: borrowerRows[2].id, principal, annualInterestRate: 8.5, termMonths: 36, monthlyPayment, totalRepayable: monthlyPayment * 36, outstandingBalance: monthlyPayment * 28, nextDueDate: new Date(Date.now() + 9 * 86400000).toISOString(), status: "active", createdAt: now }).returning().get();
  db.insert(payments).values([{ loanId: loan.id, amount: monthlyPayment, paidAt: new Date(Date.now() - 22 * 86400000).toISOString(), note: "Scheduled payment" }, { loanId: loan.id, amount: monthlyPayment, paidAt: new Date(Date.now() - 52 * 86400000).toISOString(), note: "Scheduled payment" }]).run();
}

seedDatabase();
