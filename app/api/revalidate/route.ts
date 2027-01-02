import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import crypto from "crypto";

const PATHS = ["/", "/updates", "/status", "/features", "/install", "/plugins", "/download"];

export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  const sigHeader = req.headers.get("x-hub-signature-256");
  const body = await req.text();

  if (secret) {
    if (!sigHeader) {
      return NextResponse.json({ error: "missing signature" }, { status: 401 });
    }
    const expected = "sha256=" + crypto.createHmac("sha256", secret).update(body).digest("hex");
    if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sigHeader))) {
      return NextResponse.json({ error: "bad signature" }, { status: 401 });
    }
  }

  for (const p of PATHS) revalidatePath(p);
  return NextResponse.json({ revalidated: PATHS, at: Date.now() });
}

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  const secret = process.env.REVALIDATE_SECRET;
  if (secret && token !== secret) {
    return NextResponse.json({ error: "bad token" }, { status: 401 });
  }
  for (const p of PATHS) revalidatePath(p);
  return NextResponse.json({ revalidated: PATHS, at: Date.now() });
}
