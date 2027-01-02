export const revalidate = 300; // 5 min cache

interface GithubRelease {
  tag_name: string;
  name: string;
  published_at: string;
  prerelease: boolean;
  assets: { name: string; browser_download_url: string; size: number }[];
}

async function getLatestReleases(): Promise<{
  android?: GithubRelease;
  desktop?: GithubRelease;
}> {
  try {
    const r = await fetch(
      "https://api.github.com/repos/kaennn9/talazein-releases/releases?per_page=30",
      { next: { revalidate: 300 }, headers: { Accept: "application/vnd.github+json" } },
    );
    if (!r.ok) return {};
    const releases: GithubRelease[] = await r.json();
    const android = releases.find((x) => x.tag_name.startsWith("android-"));
    const desktop = releases.find((x) => x.tag_name.startsWith("desktop-"));
    return { android, desktop };
  } catch {
    return {};
  }
}

export default async function Home() {
  const { android, desktop } = await getLatestReleases();

  const androidApk = android?.assets.find((a) => a.name.endsWith(".apk"));
  const desktopExe = desktop?.assets.find((a) => a.name.endsWith(".exe"));

  return (
    <>
      <header className="hero">
        <h1>تيلجرام بنكهة iOS، سريع وخاص</h1>
        <p className="lead">
          تطبيق مراسلة مبني على سورس تيلجرام، بتحديثات تلقائية، plugins قابلة للتحميل،
          وتصميم iOS-style ناعم. مجاني ومفتوح.
        </p>
        <div className="ctas">
          {androidApk && (
            <a className="btn primary" href={androidApk.browser_download_url}>
              ⬇ Android · {formatSize(androidApk.size)}
            </a>
          )}
          {desktopExe && (
            <a className="btn primary" href={desktopExe.browser_download_url}>
              ⬇ Windows · {formatSize(desktopExe.size)}
            </a>
          )}
          <a className="btn ghost" href="/plugins">
            ✨ تصفّح الـ Plugins
          </a>
        </div>
      </header>

      <section className="section">
        <h2>أحدث الإصدارات</h2>
        <p className="sub">مبنيّة تلقائياً على GitHub Actions ومرفوعة هنا.</p>
        <div className="grid">
          {android ? (
            <ReleaseCard
              platform="Android"
              platformClass="android"
              release={android}
            />
          ) : (
            <EmptyCard text="لا توجد نسخة Android بعد" />
          )}
          {desktop ? (
            <ReleaseCard
              platform="Windows"
              platformClass="desktop"
              release={desktop}
            />
          ) : (
            <EmptyCard text="لا توجد نسخة Windows بعد" />
          )}
        </div>
      </section>

      <section className="section">
        <h2>مميزات</h2>
        <div className="grid">
          <FeatureCard icon="🔄" title="تحديثات تلقائية" desc="الـ updater الداخلي بيتحقق من GitHub مباشرة ويحدّث التطبيق بدون تدخّل." />
          <FeatureCard icon="✨" title="Plugins" desc="أضف ميزات جديدة بدون إعادة بناء — ملف Python واحد يتحمّل في ثواني." />
          <FeatureCard icon="🔒" title="موقّع وآمن" desc="كل إصدار موقّع بمفتاح ثابت، ومرفوع من CI شفاف." />
          <FeatureCard icon="🎨" title="تصميم iOS" desc="ثيم iOS-style كامل يشمل كل التطبيق — ألوان، bubbles، navigation." />
        </div>
      </section>

      <section className="section">
        <h2>Update API</h2>
        <p className="sub">
          الـ updater الداخلي بيقرأ من <code>/api/update?platform=...</code> أو
          مباشرة من GitHub API. مفتوح لأي client.
        </p>
        <div className="card" style={{ maxWidth: 680 }}>
          <code style={{ display: "block", padding: "12px", lineHeight: 1.6 }}>
            GET /api/update?platform=android<br />
            GET /api/update?platform=desktop
          </code>
        </div>
      </section>
    </>
  );
}

function ReleaseCard({
  platform,
  platformClass,
  release,
}: {
  platform: string;
  platformClass: string;
  release: GithubRelease;
}) {
  const primary = release.assets.find((a) =>
    /\.(apk|exe|dmg|AppImage)$/.test(a.name),
  );
  return (
    <div className="card">
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <span className={`pill ${platformClass}`}>{platform}</span>
        <span style={{ color: "var(--muted)", fontSize: 12 }}>
          {new Date(release.published_at).toLocaleDateString()}
        </span>
      </div>
      <h3 style={{ margin: "0 0 6px", fontSize: 17, fontWeight: 600 }}>
        {release.name || release.tag_name}
      </h3>
      <p style={{ color: "var(--muted)", fontSize: 13, margin: "0 0 14px" }}>
        {release.assets.length} ملف
      </p>
      {primary && (
        <a className="btn primary" href={primary.browser_download_url} style={{ padding: "10px 16px", fontSize: 13 }}>
          ⬇ تحميل · {formatSize(primary.size)}
        </a>
      )}
    </div>
  );
}

function EmptyCard({ text }: { text: string }) {
  return (
    <div className="card" style={{ color: "var(--muted)", textAlign: "center" }}>
      {text}
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="card">
      <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
      <h3 style={{ margin: "0 0 6px", fontSize: 17, fontWeight: 600 }}>{title}</h3>
      <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.5, margin: 0 }}>
        {desc}
      </p>
    </div>
  );
}

function formatSize(bytes: number): string {
  const mb = bytes / 1024 / 1024;
  return mb > 1 ? `${mb.toFixed(1)} MB` : `${(bytes / 1024).toFixed(0)} KB`;
}
