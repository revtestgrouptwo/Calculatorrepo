import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import "@/db/seed";
import { alerts } from "@/db/schema";
import { acknowledgeSchema } from "@/lib/validation";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  try {
    const parsed = acknowledgeSchema.safeParse(await request.json());
    if (!parsed.success)
      return NextResponse.json(
        {
          error: {
            code: "INVALID_NOTE",
            message: "Add a note of at least 3 characters.",
          },
        },
        { status: 400 },
      );
    const alert = db.select().from(alerts).where(eq(alerts.id, id)).get();
    if (!alert)
      return NextResponse.json(
        { error: { code: "NOT_FOUND", message: "Alert not found." } },
        { status: 404 },
      );
    db.update(alerts)
      .set({ acknowledged: true, note: parsed.data.note })
      .where(eq(alerts.id, id))
      .run();
    return NextResponse.json({
      alert: { ...alert, acknowledged: true, note: parsed.data.note },
    });
  } catch (error) {
    console.error("alert_acknowledge_failed", error);
    return NextResponse.json(
      {
        error: {
          code: "ACKNOWLEDGE_FAILED",
          message: "Unable to acknowledge alert.",
        },
      },
      { status: 500 },
    );
  }
}
