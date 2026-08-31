import { NextResponse } from "next/server";

import { db } from "@/db";
import { reports } from "@/db/schema";
import { getCurrentUserId } from "@/lib/auth";
import { reportSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const parsed = reportSchema.safeParse(await request.json());
  if (!parsed.success)
    return NextResponse.json(
      {
        error: "Please choose a reason with a little more detail.",
        code: "INVALID_REPORT",
      },
      { status: 400 },
    );
  const created = db
    .insert(reports)
    .values({ ...parsed.data, reporterId: getCurrentUserId() })
    .returning()
    .get();
  return NextResponse.json(
    { data: { submitted: true, id: created.id } },
    { status: 201 },
  );
}
