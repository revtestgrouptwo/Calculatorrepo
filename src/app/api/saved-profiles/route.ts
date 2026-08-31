import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { db } from "@/db";
import { savedProfiles } from "@/db/schema";
import { getCurrentUserId } from "@/lib/auth";
import { idSchema } from "@/lib/validation";

export async function GET() {
  const rows = db
    .select()
    .from(savedProfiles)
    .where(eq(savedProfiles.userId, getCurrentUserId()))
    .all();
  return NextResponse.json({ data: rows });
}

export async function POST(request: Request) {
  const parsed = idSchema.safeParse((await request.json()).profileId);
  if (!parsed.success)
    return NextResponse.json(
      { error: "Invalid profile.", code: "INVALID_PROFILE" },
      { status: 400 },
    );
  const userId = getCurrentUserId();
  const existing = db
    .select()
    .from(savedProfiles)
    .where(
      and(
        eq(savedProfiles.userId, userId),
        eq(savedProfiles.profileId, parsed.data),
      ),
    )
    .get();
  if (existing) {
    db.delete(savedProfiles).where(eq(savedProfiles.id, existing.id)).run();
    return NextResponse.json({
      data: { saved: false, profileId: parsed.data },
    });
  }
  db.insert(savedProfiles).values({ userId, profileId: parsed.data }).run();
  return NextResponse.json(
    { data: { saved: true, profileId: parsed.data } },
    { status: 201 },
  );
}
