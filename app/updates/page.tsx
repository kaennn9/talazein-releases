import { TopNav, Footer, SHARED_STYLES } from "../_shared/nav";
import { IconDownload } from "../_shared/icons";

export const revalidate = 60;

interface GHAsset {
  name: string;
  browser_download_url: string;
  size: number;
  download_count: number;
  content_type: string;
}
interface GHRelease {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  published_at: string;
  prerelease: boolean;
  draft: boolean;
  html_url: string;
  assets: GHAsset[];
}

async function fetchAllReleases(): Promise<GHRelease[]> {
  const out: GHRelease[] = [];
  for (let page = 1; page <= 4; page++) {
    const r = await fetch(
      `https://api.github.com/repos/kaennn9/talazein-releases/releases?per_page=100&page=${page}`,
      {
        next: { revalidate: 60 },
        headers: { Accept: "application/vnd.github+json" },
      },
    );
    if (!r.ok) break;
    const batch: GHRelease[] = await r.json();
    if (!batch.length) break;
    out.push(...batch);
    if (batch.length < 100) break;
  }
  return out.filter((x) => !x.draft);
}

function platformOf(r: GHRelease): "android" | "desktop" | "other" {
  if (r.tag_name.toLowerCase().startsWith("android")) return "android";
  if (r.tag_name.toLowerCase().startsWith("desktop")) return "desktop";
  const names = r.assets.map((a) => a.name.toLowerCase());
  if (names.some((n) => n.endsWith(".apk"))) return "android";
  if (names.some((n) => /\.(exe|msi|dmg|appimage)$/.test(n))) return "desktop";
  return "other";
}

function fmtDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

function fmtSize(bytes: number) {
  const mb = bytes / 1024 / 1024;
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${(bytes / 1024).toFixed(0)} KB`;
}

export default async function UpdatesPage() {
  const releases = await fetchAllReleases();
  const totalDownloads = releases.reduce(
    (sum, r) => sum + r.assets.reduce((s, a) => s + a.download_count, 0),
    0,
  );

  return (
    <div className="page">
      <TopNav active="/updates" />

      <header className="hero">
        <div className="eyebrow">سجل الإصدارات</div>
        <h1>التحديثات</h1>
        <p className="lead">
          كل الإصدارات من <code>talazein-releases</code>، حيّة من GitHub.
        </p>
        <div className="stats">
          <div className="stat">
            <div className="k">الإصدارات</div>
            <div className="v">{releases.length}</div>
          </div>
          <div className="stat">
            <div className="k">إجمالي التنزيلات</div>
            <div className="v">{totalDownloads.toLocaleString("ar-EG")}</div>
          </div>
          <div className="stat">
            <div className="k">أحدث تحديث</div>
            <div className="v small">
              {releases[0] ? fmtDate(releases[0].published_at) : "—"}
            </div>
          </div>
        </div>
      </header>

      <main className="list">
        {releases.map((r) => {
          const plat = platformOf(r);
          return (
            <article key={r.id} className={`release ${plat}`}>
              <header className="rhead">
                <div className="meta">
                  <span className={`pill ${plat}`}>
                    {plat === "android" ? "Android" : plat === "desktop" ? "Windows" : "عام"}
                  </span>
                  {r.prerelease && <span className="pill warn">Beta</span>}
                  <span className="date">{fmtDate(r.published_at)}</span>
                </div>
                <h2>{r.name || r.tag_name}</h2>
                <div className="tag">
                  <code>{r.tag_name}</code>
                </div>
              </header>

              {r.body && r.body.trim() && (
                <details className="notes">
                  <summary>ملاحظات الإصدار</summary>
                  <pre>{r.body}</pre>
                </details>
              )}

              {r.assets.length > 0 && (
                <div className="assets">
                  {r.assets.map((a) => (
                    <a
                      key={a.name}
                      href={a.browser_download_url}
                      className="asset"
                      download
                    >
                      <span className="aname"><IconDownload size={14} /> {a.name}</span>
                      <span className="ainfo">
                        {fmtSize(a.size)} · {a.download_count.toLocaleString("ar-EG")} تنزيل
                      </span>
                    </a>
                  ))}
                </div>
              )}

              <a href={r.html_url} className="ghlink" target="_blank" rel="noopener">
                عرض على GitHub ↗
              </a>
            </article>
          );
        })}

        {releases.length === 0 && (
          <div className="empty">لا توجد إصدارات حالياً.</div>
        )}
      </main>

      <Footer />

      <style>{SHARED_STYLES + `
        .stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; margin-top: 24px; }
        .stat { background: var(--surface); border: 1px solid var(--line);
          border-radius: 16px; padding: 16px; backdrop-filter: blur(14px) saturate(140%); }
        .stat .k { color: var(--muted); font-size: 12px; margin-bottom: 4px; }
        .stat .v { font-size: 26px; font-weight: 700; letter-spacing: -.02em; }
        .stat .v.small { font-size: 15px; font-weight: 500; }

        .list { display: flex; flex-direction: column; gap: 14px; }
        .release { background: var(--surface); border: 1px solid var(--line);
          border-radius: 18px; padding: 20px; backdrop-filter: blur(14px) saturate(140%);
          transition: transform .18s, border-color .18s; }
        .release:hover { transform: translateY(-1px); border-color: rgba(0,0,0,.1); }

        .rhead .meta { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-bottom: 8px; }
        .rhead h2 { margin: 0 0 4px; font-size: 20px; font-weight: 600; letter-spacing: -.01em; }
        .rhead .tag { margin-bottom: 14px; }
        .pill { padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 600; letter-spacing: .3px; }
        .pill.android { background: rgba(48,209,88,.15); color: #248a3d; }
        .pill.desktop { background: rgba(0,122,255,.1); color: var(--accent); }
        .pill.other { background: rgba(0,0,0,.08); color: var(--muted); }
        .pill.warn { background: rgba(255,214,10,.15); color: #b25000; }
        .date { color: var(--muted); font-size: 12px; }

        .notes { margin: 0 0 14px; }
        .notes summary { cursor: pointer; color: var(--accent); font-size: 13px; padding: 4px 0; list-style: none; }
        .notes summary::before { content: "▸ "; font-size: 10px; margin-inline-end: 6px; }
        .notes[open] summary::before { content: "▾ "; }
        .notes pre { background: var(--silver-2); border: 1px solid var(--line);
          border-radius: 10px; padding: 12px 14px; font-size: 12.5px; line-height: 1.55;
          overflow: auto; max-height: 260px; white-space: pre-wrap; direction: ltr; text-align: start; }

        .assets { display: grid; gap: 8px; margin-bottom: 12px; }
        .asset { display: flex; justify-content: space-between; align-items: center;
          padding: 10px 14px; background: var(--silver-2);
          border: 1px solid var(--line); border-radius: 12px;
          font-size: 13px; transition: .15s; }
        .asset:hover { background: rgba(10,132,255,.1); border-color: rgba(10,132,255,.3); }
        .aname { font-weight: 500; }
        .ainfo { color: var(--muted); font-size: 11.5px; }

        .ghlink { display: inline-block; font-size: 12px; color: var(--muted);
          padding: 4px 0; transition: .15s; }
        .ghlink:hover { color: var(--accent); }

        .empty { text-align: center; color: var(--muted); padding: 60px 20px;
          background: var(--surface); border-radius: 18px; }

        .bottom { margin-top: 60px; padding: 24px 0;
          border-top: 1px solid var(--line);
          color: var(--muted); font-size: 13px;
          display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }

        @media (max-width: 640px) {
          .hero h1 { font-size: 34px; }
          .stats { grid-template-columns: 1fr; }
          .page { padding: 20px 16px 60px; }
        }
      `}</style>
    </div>
  );
}
