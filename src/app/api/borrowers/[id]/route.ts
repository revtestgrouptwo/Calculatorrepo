import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import "@/db/seed";
import {
  alerts,
  borrowers,
  covenants,
  facilities,
  financials,
} from "@/db/schema";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  try {
    const borrower = db
      .select()
      .from(borrowers)
      .where(eq(borrowers.id, id))
      .get();
    if (!borrower)
      return NextResponse.json(
        { error: { code: "NOT_FOUND", message: "Borrower not found." } },
        { status: 404 },
      );
    return NextResponse.json({
      borrower,
      facilities: db
        .select()
        .from(facilities)
        .where(eq(facilities.borrowerId, id))
        .all(),
      financials: db
        .select()
        .from(financials)
        .where(eq(financials.borrowerId, id))
        .all(),
      covenants: db
        .select()
        .from(covenants)
        .where(eq(covenants.borrowerId, id))
        .all(),
      alerts: db.select().from(alerts).where(eq(alerts.borrowerId, id)).all(),
    });
  } catch (error) {
    console.error("borrower_fetch_failed", error);
    return NextResponse.json(
      {
        error: {
          code: "BORROWER_FETCH_FAILED",
          message: "Unable to load borrower.",
        },
      },
      { status: 500 },
    );
  }
}
