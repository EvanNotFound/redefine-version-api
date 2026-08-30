import { kv } from "@vercel/kv";
import { NextResponse } from "next/server";
import {
  toLegacyVersionInfo,
  VERSION_SNAPSHOT_KEY,
  VersionSnapshot,
} from "@/lib/version-tracker";

export const dynamic = "force-dynamic";

// DEPRECATED: use /api/v3/info. This endpoint preserves the wrapped v2 format.
export async function GET() {
  const snapshot = await kv.get<VersionSnapshot>(VERSION_SNAPSHOT_KEY);

  if (snapshot) {
    return NextResponse.json({
      status: "success",
      data: toLegacyVersionInfo(snapshot),
      message: "Successfully fetched redefine version info.",
    });
  }

  const [
    npmVersion,
    staticfileCDN,
    bootCDN,
    zstaticCDN,
    sustechCDN,
    cdnjsCDN,
    npmMirrorCDN,
  ] = await Promise.all([
    kv.get("npmVersion"),
    kv.get("staticfileCDN"),
    kv.get("bootCDN"),
    kv.get("zstaticCDN"),
    kv.get("sustechCDN"),
    kv.get("cdnjsCDN"),
    kv.get("npmMirrorCDN"),
  ]);

  return NextResponse.json({
    status: "success",
    data: {
      npmVersion,
      staticfileCDN,
      bootCDN,
      zstaticCDN,
      sustechCDN,
      cdnjsCDN,
      npmMirrorCDN,
    },
    message: "Successfully fetched redefine version info.",
  });
}
