import { kv } from "@vercel/kv";
import { NextResponse } from "next/server";
import {
  VERSION_SNAPSHOT_KEY,
  VersionSnapshot,
} from "@/lib/version-tracker";

export const dynamic = "force-dynamic";

export async function GET() {
  const snapshot = await kv.get<VersionSnapshot>(VERSION_SNAPSHOT_KEY);

  if (!snapshot) {
    return NextResponse.json(
      { error: "Version snapshot is not initialized" },
      { status: 503 },
    );
  }

  return NextResponse.json(snapshot);
}
