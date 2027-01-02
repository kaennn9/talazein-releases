import { NextRequest, NextResponse } from "next/server";

export const revalidate = 60;

const RELEASES_API =
  "https://api.github.com/repos/kaennn9/talazein-releases/releases?per_page=30";

interface GHRelease {
  tag_name: string;
  name: string;
  published_at: string;
  prerelease: boolean;
  body: string;
  assets: { name: string; browser_download_url: string; size: number; content_type: string }[];
}

export async function GET(request: NextRequest) {
  const platform = request.nextUrl.searchParams.get("platform");
  if (!platform || !["android", "desktop"].includes(platform)) {
    return NextResponse.json(
      { error: "platform must be 'android' or 'desktop'" },
      { status: 400 },
    );
  }

  try {
    const r = await fetch(RELEASES_API, {
      next: { revalidate: 60 },
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!r.ok) {
      return NextResponse.json(
        { error: `GitHub API returned ${r.status}` },
        { status: 502 },
      );
    }
    const releases: GHRelease[] = await r.json();
    const prefix = platform === "android" ? "android-" : "desktop-";
    const latest = releases.find(
      (x) => x.tag_name.startsWith(prefix) && !x.prerelease,
    ) || releases.find((x) => x.tag_name.startsWith(prefix));

    if (!latest) {
      return NextResponse.json(
        { error: `no release for ${platform} yet` },
        { status: 404 },
      );
    }

    const version = latest.tag_name.replace(prefix, "").replace(/^v/, "");
    return NextResponse.json({
      platform,
      version,
      tag: latest.tag_name,
      name: latest.name,
      published_at: latest.published_at,
      notes: latest.body,
      assets: latest.assets.map((a) => ({
        name: a.name,
        size: a.size,
        url: a.browser_download_url,
        mime: a.content_type,
      })),
    });
  } catch (e) {
    return NextResponse.json(
      { error: String(e) },
      { status: 500 },
    );
  }
}
