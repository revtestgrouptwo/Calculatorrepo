import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { borrowers, loans } from "@/db/schema";
import { isOverdue } from "@/lib/credit";
import "@/db/seed";
export async function GET() { const rows = db.select({ loan: loans, borrower: borrowers }).from(loans).leftJoin(borrowers, eq(loans.borrowerId, borrowers.id)).orderBy(desc(loans.createdAt)).all(); return NextResponse.json(rows.map(({ loan, borrower }) => ({ ...loan, borrower, status: isOverdue(loan.nextDueDate, loan.outstandingBalance) ? "overdue" : loan.status }))); }
