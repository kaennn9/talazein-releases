export const revalidate = 300;

interface GHRelease {
  tag_name: string;
  name: string;
  published_at: string;
  prerelease: boolean;
  body: string;
  assets: { name: string; browser_download_url: string; size: number }[];
}

async function getAll(): Promise<GHRelease[]> {
  try {
    const r = await fetch(
      "https://api.github.com/repos/kaennn9/talazein-releases/releases?per_page=30",
      { next: { revalidate: 300 }, headers: { Accept: "application/vnd.github+json" } },
    );
    if (!r.ok) return [];
    return await r.json();
  } catch {
    return [];
  }
}

export default async function Download() {
  const all = await getAll();
  const android = all.filter((r) => r.tag_name.startsWith("android-"));
  const desktop = all.filter((r) => r.tag_name.startsWith("desktop-"));

  return (
    <>
      <header className="hero" style={{ padding: "40px 0 20px" }}>
        <h1>تحميل</h1>
        <p className="lead">أحدث الإصدارات — مبنيّة تلقائياً على GitHub Actions.</p>
      </header>

      <section className="section" style={{ marginTop: 20 }}>
        <h2>Android</h2>
        {android.length === 0 ? (
          <div className="card" style={{ color: "var(--muted)" }}>لا توجد إصدارات بعد.</div>
        ) : (
          <div className="grid">
            {android.slice(0, 6).map((r) => <ReleaseCard key={r.tag_name} release={r} />)}
          </div>
        )}
      </section>

      <section className="section">
        <h2>Windows Desktop</h2>
        {desktop.length === 0 ? (
          <div className="card" style={{ color: "var(--muted)" }}>لا توجد إصدارات بعد.</div>
        ) : (
          <div className="grid">
            {desktop.slice(0, 6).map((r) => <ReleaseCard key={r.tag_name} release={r} />)}
          </div>
        )}
      </section>
    </>
  );
}

function ReleaseCard({ release }: { release: GHRelease }) {
  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span className="pill" style={{ fontSize: 11 }}>{release.tag_name}</span>
        {release.prerelease && <span className="pill" style={{ background: "rgba(255,214,10,.15)", color: "#ffd60a" }}>Beta</span>}
      </div>
      <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 600 }}>{release.name || release.tag_name}</h3>
      <p style={{ color: "var(--muted)", fontSize: 12, margin: "0 0 14px" }}>
        {new Date(release.published_at).toLocaleDateString()}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {release.assets.map((a) => (
          <a key={a.name} href={a.browser_download_url} className="btn ghost" style={{ padding: "8px 14px", fontSize: 13, justifyContent: "space-between" }}>
            <span>⬇ {a.name}</span>
            <span style={{ color: "var(--muted)", fontSize: 11 }}>{(a.size/1024/1024).toFixed(1)} MB</span>
          </a>
        ))}
      </div>
    </div>
  );
}
