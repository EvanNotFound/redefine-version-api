import { kv } from "@vercel/kv";
import { NextResponse } from "next/server";
import {
  toLegacyVersionInfo,
  VERSION_SNAPSHOT_KEY,
  VersionSnapshot,
} from "@/lib/version-tracker";

export const dynamic = "force-dynamic";

// DEPRECATED
export async function GET() {
  const snapshot = await kv.get<VersionSnapshot>(VERSION_SNAPSHOT_KEY);

  if (snapshot) {
    const legacy = toLegacyVersionInfo(snapshot);
    return NextResponse.json({
      npmVersion: legacy.npmVersion,
      staticfileCDN: legacy.staticfileCDN,
      bootCDN: legacy.bootCDN,
    });
  }

  const [npmVersion, staticfileCDN, bootCDN] = await Promise.all([
    kv.get("npmVersion"),
    kv.get("staticfileCDN"),
    kv.get("bootCDN"),
  ]);

  return NextResponse.json({
    //legacy
    npmVersion,
    staticfileCDN,
    bootCDN,
  });
}
