import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { borrowers } from "@/db/schema";
import "@/db/seed";

const borrowerSchema = z.object({ name: z.string().trim().min(2), email: z.string().email(), phone: z.string().trim().min(7), address: z.string().trim().min(5) });

export async function GET() { return NextResponse.json(db.select().from(borrowers).orderBy(desc(borrowers.createdAt)).all()); }
export async function POST(request: Request) {
  const parsed = borrowerSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Enter valid borrower details." }, { status: 400 });
  const borrower = db.insert(borrowers).values({ ...parsed.data, createdAt: new Date().toISOString() }).returning().get();
  return NextResponse.json(borrower, { status: 201 });
}
