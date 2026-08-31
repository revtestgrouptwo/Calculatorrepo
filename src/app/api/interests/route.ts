import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { db } from "@/db";
import { interests } from "@/db/schema";
import { getCurrentUserId } from "@/lib/auth";
import { interestSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const parsed = interestSchema.safeParse(await request.json());
  if (!parsed.success)
    return NextResponse.json(
      { error: "Invalid profile.", code: "INVALID_PROFILE" },
      { status: 400 },
    );
  const senderId = getCurrentUserId();
  if (senderId === parsed.data.profileId)
    return NextResponse.json(
      {
        error: "You cannot express interest in your own profile.",
        code: "SELF_INTEREST",
      },
      { status: 400 },
    );
  const existing = db
    .select()
    .from(interests)
    .where(
      and(
        eq(interests.senderId, senderId),
        eq(interests.recipientId, parsed.data.profileId),
      ),
    )
    .get();
  if (existing)
    return NextResponse.json(
      {
        error: "You have already expressed interest.",
        code: "DUPLICATE_INTEREST",
      },
      { status: 409 },
    );
  const created = db
    .insert(interests)
    .values({ senderId, recipientId: parsed.data.profileId })
    .returning()
    .get();
  return NextResponse.json({ data: created }, { status: 201 });
}
