import { TopNav, Footer, SHARED_STYLES } from "../_shared/nav";

export const revalidate = 30;
export const dynamic = "force-dynamic";

interface Check {
  key: string;
  label: string;
  endpoint: string;
  what: string;
  ok: boolean;
  ms: number | null;
  detail: string;
}

async function probe(url: string, init?: RequestInit): Promise<{ ok: boolean; ms: number | null; status: number }> {
  const t0 = Date.now();
  try {
    const r = await fetch(url, { cache: "no-store", ...init });
    return { ok: r.ok, ms: Date.now() - t0, status: r.status };
  } catch {
    return { ok: false, ms: null, status: 0 };
  }
}

async function runChecks(): Promise<{ checks: Check[]; latest?: { tag_name: string; published_at: string } }> {
  const [gh, tg, page, apk, exe] = await Promise.all([
    probe("https://api.github.com/repos/kaennn9/talazein-releases/releases/latest"),
    probe("https://api.telegram.org/"),
    probe("https://talazein-two.vercel.app/"),
    probe("https://github.com/kaennn9/talazein-releases/releases/latest/download/telenex-android-arm64.apk", { method: "HEAD", redirect: "follow" }),
    probe("https://github.com/kaennn9/talazein-releases/releases/latest/download/telenex-setup-x64.exe", { method: "HEAD", redirect: "follow" }),
  ]);

  let latest: { tag_name: string; published_at: string } | undefined;
  try {
    const r = await fetch(
      "https://api.github.com/repos/kaennn9/talazein-releases/releases/latest",
      { cache: "no-store", headers: { Accept: "application/vnd.github+json" } },
    );
    if (r.ok) latest = await r.json();
  } catch {}

  const checks: Check[] = [
    { key: "release", label: "GitHub Releases", endpoint: "GET /repos/…/releases/latest", what: "بيانات آخر إصدار",
      ok: gh.ok, ms: gh.ms, detail: gh.ok ? `HTTP ${gh.status}` : "تعذّر الوصول" },
    { key: "tg", label: "شبكة Telegram", endpoint: "api.telegram.org", what: "الوصول للشبكة",
      ok: tg.ok || tg.status === 404, ms: tg.ms, detail: tg.ms !== null ? `HTTP ${tg.status}` : "فشل الاتصال" },
    { key: "page", label: "صفحة التحميل", endpoint: "HEAD /", what: "الواجهة الحية",
      ok: page.ok, ms: page.ms, detail: page.ok ? `HTTP ${page.status}` : "غير متاحة" },
    { key: "apk", label: "ملف أندرويد", endpoint: "telenex-android-arm64.apk", what: "تحميل APK",
      ok: apk.ok, ms: apk.ms, detail: apk.ok ? `HTTP ${apk.status}` : "غير متاح" },
    { key: "exe", label: "ملف ويندوز", endpoint: "telenex-setup-x64.exe", what: "تحميل Setup",
      ok: exe.ok, ms: exe.ms, detail: exe.ok ? `HTTP ${exe.status}` : "غير متاح" },
  ];

  return { checks, latest };
}

export default async function StatusPage() {
  const { checks, latest } = await runChecks();
  const okCount = checks.filter((c) => c.ok).length;
  const overallOk = okCount === checks.length;
  const overallPartial = okCount > 0 && okCount < checks.length;

  return (
    <div className="page">
      <TopNav active="/status" />
      <header className="hero">
        <div className="eyebrow">مراقبة حيّة</div>
        <h1>حالة الخدمات</h1>
        <p className="lead">فحص حي من الخادم — بدون أي بيانات حساب.</p>
        {latest && (
          <div className="rel-pill">
            الإصدار الحالي: <code>{latest.tag_name}</code> · {new Date(latest.published_at).toLocaleDateString("ar-EG")}
          </div>
        )}
      </header>

      <div className={`overall ${overallOk ? "ok" : overallPartial ? "warn" : "bad"}`}>
        <div className="orb"></div>
        <div>
          <h2>
            {overallOk ? "كل الخدمات تعمل" : overallPartial ? "بعض الخدمات متأثرة" : "تعذّر الوصول"}
          </h2>
          <p>
            {okCount} من {checks.length} خدمات تستجيب — آخر فحص منذ ثوانٍ.
          </p>
        </div>
        <div className="stamp">
          <b>{new Date().toLocaleTimeString("ar-EG")}</b>
          <span>يتحدّث تلقائياً كل 30 ثانية</span>
        </div>
      </div>

      <main className="svc-grid">
        {checks.map((c) => (
          <article key={c.key} className={`svc ${c.ok ? "ok" : "bad"}`}>
            <div className="svc-head">
              <span className="dot"></span>
              <span className="name">{c.label}</span>
              <span className="lat">{c.ms !== null ? `${c.ms}ms` : "—"}</span>
            </div>
            <div className="desc">{c.endpoint}</div>
            <div className="svc-foot">
              <span>{c.what}</span>
              <span className="meta">{c.detail}</span>
            </div>
          </article>
        ))}
      </main>

      <div className="quiet">
        {overallOk
          ? "لا حوادث مسجّلة. الخدمات مستقرة، وملفات التحميل بتتحدث مع كل إصدار."
          : "هنراقب الوضع. أعِد تحميل الصفحة بعد دقيقة إذا استمر التأثر."}
      </div>

      <Footer />
      <style>{SHARED_STYLES + `
        .rel-pill { display: inline-block; margin-top: 14px; padding: 6px 12px;
          background: rgba(10,132,255,.14); color: #6ab3ff; border-radius: 999px; font-size: 13px; }
        .overall { display: grid; grid-template-columns: auto 1fr auto; gap: 20px; align-items: center;
          padding: 24px; border-radius: 20px; margin-bottom: 20px;
          background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.06);
          backdrop-filter: blur(14px) saturate(140%); }
        .overall h2 { margin: 0 0 4px; font-size: 22px; font-weight: 600; letter-spacing: -.01em; }
        .overall p { margin: 0; color: #9a9aa3; font-size: 13px; }
        .overall .orb { width: 52px; height: 52px; border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, #30d158, #1c7a36);
          box-shadow: 0 0 22px rgba(48,209,88,.5); }
        .overall.warn .orb { background: radial-gradient(circle at 30% 30%, #ffd60a, #a87c00);
          box-shadow: 0 0 22px rgba(255,214,10,.5); }
        .overall.bad .orb { background: radial-gradient(circle at 30% 30%, #ff453a, #8a2119);
          box-shadow: 0 0 22px rgba(255,69,58,.5); }
        .overall .stamp { text-align: end; font-size: 12px; color: #9a9aa3; }
        .overall .stamp b { display: block; color: #f2f2f7; font-size: 14px; margin-bottom: 2px;
          font-family: ui-monospace,Menlo,monospace; }
        .svc-grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(260px,1fr)); gap: 12px; margin-bottom: 22px; }
        .svc { background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.06);
          border-radius: 16px; padding: 16px; backdrop-filter: blur(14px); }
        .svc .svc-head { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
        .svc .dot { width: 9px; height: 9px; border-radius: 50%; background: #9a9aa3;
          box-shadow: 0 0 10px currentColor; }
        .svc.ok .dot { background: #30d158; color: #30d158; }
        .svc.bad .dot { background: #ff453a; color: #ff453a; }
        .svc .name { flex: 1; font-weight: 600; font-size: 14px; }
        .svc .lat { color: #9a9aa3; font-size: 12px; font-family: ui-monospace,Menlo,monospace; }
        .svc .desc { color: #9a9aa3; font-size: 11.5px; font-family: ui-monospace,Menlo,monospace;
          padding: 8px 0; border-top: 1px dashed rgba(255,255,255,.05);
          border-bottom: 1px dashed rgba(255,255,255,.05); margin-bottom: 8px; }
        .svc .svc-foot { display: flex; justify-content: space-between; font-size: 12px; color: #9a9aa3; }
        .svc .svc-foot .meta { color: #ddd; font-family: ui-monospace,Menlo,monospace; }
        .quiet { text-align: center; padding: 20px; color: #9a9aa3; font-size: 13px;
          background: rgba(255,255,255,.02); border-radius: 14px;
          border: 1px dashed rgba(255,255,255,.06); }
        @media (max-width: 640px) {
          .overall { grid-template-columns: 1fr; text-align: center; }
          .overall .stamp { text-align: center; }
        }
      `}</style>
    </div>
  );
}
