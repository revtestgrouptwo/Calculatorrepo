import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { applications, borrowers } from "@/db/schema";
import "@/db/seed";

const applicationSchema = z.object({ borrowerId: z.coerce.number().int().positive(), requestedAmount: z.coerce.number().positive().max(1000000), purpose: z.string().trim().min(3), termMonths: z.coerce.number().int().min(1).max(84) });
export async function GET() { return NextResponse.json(db.select({ application: applications, borrower: borrowers }).from(applications).leftJoin(borrowers, eq(applications.borrowerId, borrowers.id)).orderBy(desc(applications.createdAt)).all()); }
export async function POST(request: Request) {
  const parsed = applicationSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Enter valid application details." }, { status: 400 });
  const application = db.insert(applications).values({ ...parsed.data, status: "pending", createdAt: new Date().toISOString() }).returning().get();
  return NextResponse.json(application, { status: 201 });
}
