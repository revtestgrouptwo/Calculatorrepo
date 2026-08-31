import { NextResponse } from "next/server";

import { db } from "@/db";
import { blocks } from "@/db/schema";
import { getCurrentUserId } from "@/lib/auth";
import { idSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const parsed = idSchema.safeParse((await request.json()).blockedUserId);
  if (!parsed.success)
    return NextResponse.json(
      { error: "Invalid profile.", code: "INVALID_PROFILE" },
      { status: 400 },
    );
  const created = db
    .insert(blocks)
    .values({ userId: getCurrentUserId(), blockedUserId: parsed.data })
    .returning()
    .get();
  return NextResponse.json({ data: created }, { status: 201 });
}
