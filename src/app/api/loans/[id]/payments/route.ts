import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { loans, payments } from "@/db/schema";
import "@/db/seed";
const schema = z.object({ amount: z.number().positive(), note: z.string().trim().max(160).optional() });
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) { const id = Number((await params).id); const parsed = schema.safeParse(await request.json()); const loan = db.select().from(loans).where(eq(loans.id, id)).get(); if (!loan || !parsed.success) return NextResponse.json({ error: "Enter a valid payment." }, { status: 400 }); if (parsed.data.amount > loan.outstandingBalance + 0.01) return NextResponse.json({ error: "Payment cannot exceed the outstanding balance." }, { status: 400 }); const balance = Math.max(0, loan.outstandingBalance - parsed.data.amount); db.transaction((tx) => { tx.insert(payments).values({ loanId: id, amount: parsed.data.amount, note: parsed.data.note, paidAt: new Date().toISOString() }).run(); tx.update(loans).set({ outstandingBalance: balance, status: balance === 0 ? "paid_off" : "active" }).where(eq(loans.id, id)).run(); }); return NextResponse.json({ outstandingBalance: balance }); }
