import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import "@/db/seed";
import { borrowers, covenants, financials, stressRuns } from "@/db/schema";
import { runStress } from "@/lib/risk";
import { stressInputSchema } from "@/lib/validation";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  try {
    const body = await request.json();
    const parsed = stressInputSchema.safeParse({ ...body, borrowerId: id });
    if (!parsed.success)
      return NextResponse.json(
        {
          error: {
            code: "INVALID_INPUT",
            message: "Use values within the allowed stress ranges.",
          },
        },
        { status: 400 },
      );
    const financial = db
      .select()
      .from(financials)
      .where(eq(financials.borrowerId, id))
      .get();
    const borrower = db
      .select()
      .from(borrowers)
      .where(eq(borrowers.id, id))
      .get();
    if (!financial || !borrower)
      return NextResponse.json(
        { error: { code: "NOT_FOUND", message: "Borrower not found." } },
        { status: 404 },
      );
    const covenantRows = db
      .select()
      .from(covenants)
      .where(eq(covenants.borrowerId, id))
      .all();
    const result = runStress(financial, covenantRows, parsed.data);
    db.insert(stressRuns)
      .values({
        id: crypto.randomUUID(),
        borrowerId: id,
        revenueShock: parsed.data.revenueShock,
        marginCompression: parsed.data.marginCompression,
        rateShock: parsed.data.rateShock,
        result: JSON.stringify(result),
        createdAt: new Date().toISOString(),
      })
      .run();
    return NextResponse.json({ result });
  } catch (error) {
    console.error("stress_test_failed", error);
    return NextResponse.json(
      {
        error: {
          code: "STRESS_TEST_FAILED",
          message: "Unable to run stress test.",
        },
      },
      { status: 500 },
    );
  }
}
