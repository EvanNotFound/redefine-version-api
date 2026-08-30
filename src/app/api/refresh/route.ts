import { kv } from "@vercel/kv";
import { NextRequest, NextResponse } from "next/server";
import {
  buildVersionSnapshot,
  VERSION_SNAPSHOT_KEY,
  VersionSnapshot,
} from "@/lib/version-tracker";

export async function POST(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;

  if (
    !cronSecret ||
    request.headers.get("authorization") !== `Bearer ${cronSecret}`
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const previous = await kv.get<VersionSnapshot>(VERSION_SNAPSHOT_KEY);
    const snapshot = await buildVersionSnapshot(previous ?? null);
    await kv.set(VERSION_SNAPSHOT_KEY, snapshot);

    return NextResponse.json(snapshot);
  } catch (error) {
    console.error("Failed to refresh version snapshot", error);
    return NextResponse.json(
      { error: "Failed to refresh version snapshot" },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method Not Allowed" }, { status: 405 });
}
