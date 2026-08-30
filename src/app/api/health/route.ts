import { kv } from "@vercel/kv";
import { NextResponse } from "next/server";
import {
  MAX_SNAPSHOT_AGE_MS,
  VERSION_SNAPSHOT_KEY,
  VersionSnapshot,
} from "@/lib/version-tracker";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const snapshot = await kv.get<VersionSnapshot>(VERSION_SNAPSHOT_KEY);
    const updatedAt = snapshot ? Date.parse(snapshot.updatedAt) : Number.NaN;

    if (!snapshot || !Number.isFinite(updatedAt)) {
      return NextResponse.json(
        { ok: false, error: "Version snapshot is not initialized" },
        { status: 503 },
      );
    }

    if (Date.now() - updatedAt > MAX_SNAPSHOT_AGE_MS) {
      return NextResponse.json(
        { ok: false, error: "Version snapshot is stale", updatedAt: snapshot.updatedAt },
        { status: 503 },
      );
    }

    return NextResponse.json({ ok: true, updatedAt: snapshot.updatedAt });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Version snapshot is unavailable" },
      { status: 503 },
    );
  }
}
