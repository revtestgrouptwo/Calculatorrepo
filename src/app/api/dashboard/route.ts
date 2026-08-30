import { count, eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { applications, loans } from "@/db/schema";
import { isOverdue } from "@/lib/credit";
import "@/db/seed";

export async function GET() {
  const applicationCounts = db.select({ status: applications.status, count: count() }).from(applications).groupBy(applications.status).all();
  const loanRows = db.select().from(loans).all();
  const overdue = loanRows.filter((loan) => isOverdue(loan.nextDueDate, loan.outstandingBalance));
  const outstanding = loanRows.reduce((sum, loan) => sum + loan.outstandingBalance, 0);
  return NextResponse.json({ pendingApplications: applicationCounts.find((item) => item.status === "pending")?.count ?? 0, activeLoans: loanRows.filter((loan) => loan.status !== "paid_off").length, overdueAccounts: overdue.length, outstanding, recentApplications: db.select().from(applications).orderBy(sql`${applications.createdAt} DESC`).limit(6).all() });
}
