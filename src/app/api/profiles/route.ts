import { and, eq, like } from "drizzle-orm";
import { NextResponse } from "next/server";

import { db } from "@/db";
import { profiles } from "@/db/schema";
import { getCurrentUserId } from "@/lib/auth";
import { profileQuerySchema, profileSchema } from "@/lib/validation";

export async function GET(request: Request) {
  const params = Object.fromEntries(
    new URL(request.url).searchParams.entries(),
  );
  const parsed = profileQuerySchema.safeParse(params);
  if (!parsed.success)
    return NextResponse.json(
      { error: "Invalid filters", code: "INVALID_QUERY" },
      { status: 400 },
    );
  const { city, denomination, timeline, page } = parsed.data;
  const pageSize = 6;
  const currentUserId = getCurrentUserId();
  const conditions = [eq(profiles.profileComplete, true)];
  if (city) conditions.push(like(profiles.city, `%${city}%`));
  if (denomination) conditions.push(eq(profiles.denomination, denomination));
  if (timeline) conditions.push(eq(profiles.marriageTimeline, timeline));
  const rows = db
    .select()
    .from(profiles)
    .where(and(...conditions))
    .limit(pageSize)
    .offset((page - 1) * pageSize)
    .all();
  return NextResponse.json({
    data: rows.filter((row) => row.id !== currentUserId),
    page,
    pageSize,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = profileSchema.safeParse(body);
    if (!parsed.success)
      return NextResponse.json(
        {
          error: "Please complete each required field.",
          code: "INVALID_PROFILE",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    const created = db
      .insert(profiles)
      .values({ ...parsed.data, verified: true, profileComplete: true })
      .returning()
      .get();
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    console.error("profile_create_failed", error);
    return NextResponse.json(
      {
        error: "We could not save your profile. Please try again.",
        code: "PROFILE_CREATE_FAILED",
      },
      { status: 500 },
    );
  }
}
