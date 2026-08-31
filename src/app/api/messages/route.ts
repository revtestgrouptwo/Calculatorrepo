import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { db } from "@/db";
import { matches, messages } from "@/db/schema";
import { getCurrentUserId } from "@/lib/auth";
import { messageSchema } from "@/lib/validation";

export async function GET(request: Request) {
  const matchId = new URL(request.url).searchParams.get("matchId");
  const parsed = messageSchema.shape.matchId.safeParse(matchId);
  if (!parsed.success)
    return NextResponse.json(
      { error: "Invalid match.", code: "INVALID_MATCH" },
      { status: 400 },
    );
  const match = db
    .select()
    .from(matches)
    .where(
      and(
        eq(matches.id, parsed.data),
        eq(matches.userOneId, getCurrentUserId()),
      ),
    )
    .get();
  if (!match)
    return NextResponse.json(
      { error: "Conversation not found.", code: "MATCH_NOT_FOUND" },
      { status: 404 },
    );
  return NextResponse.json({
    data: db
      .select()
      .from(messages)
      .where(eq(messages.matchId, parsed.data))
      .all(),
  });
}

export async function POST(request: Request) {
  const parsed = messageSchema.safeParse(await request.json());
  if (!parsed.success)
    return NextResponse.json(
      { error: "Write a message before sending.", code: "INVALID_MESSAGE" },
      { status: 400 },
    );
  const match = db
    .select()
    .from(matches)
    .where(
      and(
        eq(matches.id, parsed.data.matchId),
        eq(matches.userOneId, getCurrentUserId()),
      ),
    )
    .get();
  if (!match)
    return NextResponse.json(
      { error: "You can message only a mutual match.", code: "MATCH_REQUIRED" },
      { status: 403 },
    );
  const created = db
    .insert(messages)
    .values({ ...parsed.data, senderId: getCurrentUserId() })
    .returning()
    .get();
  return NextResponse.json({ data: created }, { status: 201 });
}
