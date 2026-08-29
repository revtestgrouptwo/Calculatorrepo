import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import "@/db/seed";
import { alerts, borrowers, covenants, facilities } from "@/db/schema";

export async function GET() {
  try {
    const portfolio = db
      .select()
      .from(borrowers)
      .all()
      .map((borrower) => ({
        ...borrower,
        facilities: db
          .select()
          .from(facilities)
          .where(eq(facilities.borrowerId, borrower.id))
          .all(),
        covenants: db
          .select()
          .from(covenants)
          .where(eq(covenants.borrowerId, borrower.id))
          .all(),
        alerts: db
          .select()
          .from(alerts)
          .where(eq(alerts.borrowerId, borrower.id))
          .all(),
      }));
    return NextResponse.json({ portfolio });
  } catch (error) {
    console.error("portfolio_fetch_failed", error);
    return NextResponse.json(
      {
        error: {
          code: "PORTFOLIO_FETCH_FAILED",
          message: "Unable to load portfolio.",
        },
      },
      { status: 500 },
    );
  }
}
