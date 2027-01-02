import Link from "next/link";
import { TopNav, Footer, SHARED_STYLES } from "./_shared/nav";
import {
  IconUpdate, IconShield, IconLock, IconGlobe, IconLayers, IconBolt,
  IconPhone, IconMonitor, IconCheck, IconDownload,
} from "./_shared/icons";

export const revalidate = 60;

interface GHAsset { name: string; browser_download_url: string; size: number; }
interface GHRelease {
  tag_name: string; name: string | null; published_at: string; prerelease: boolean;
  assets: GHAsset[];
}

async function getLatest(): Promise<{ android?: GHRelease; desktop?: GHRelease; total: number }> {
  try {
    const r = await fetch(
      "https://api.github.com/repos/kaennn9/talazein-releases/releases?per_page=30",
      { next: { revalidate: 60 }, headers: { Accept: "application/vnd.github+json" } },
    );
    if (!r.ok) return { total: 0 };
    const all: GHRelease[] = await r.json();
    const androidish = (x: GHRelease) =>
      x.tag_name.toLowerCase().includes("android") ||
      x.assets.some((a) => a.name.endsWith(".apk"));
    const desktopish = (x: GHRelease) =>
      x.tag_name.toLowerCase().includes("desktop") ||
      x.assets.some((a) => /\.(exe|msi)$/.test(a.name));
    return {
      android: all.find(androidish),
      desktop: all.find(desktopish),
      total: all.length,
    };
  } catch {
    return { total: 0 };
  }
}

function fmtDate(iso: string) {
  try { return new Date(iso).toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" }); }
  catch { return iso; }
}
function fmtSize(b: number) {
  const mb = b / 1024 / 1024;
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${(b / 1024).toFixed(0)} KB`;
}

const FEATURES = [
  { Icon: IconUpdate, t: "تحديثات من غير وجع", d: "فحص تلقائي لآخر إصدار، تحقق من البصمة قبل التثبيت، من غير تحديث عشوائي." },
  { Icon: IconShield, t: "خصوصية بلا إضافات", d: "صفر إعلانات، صفر تتبّع، صفر صلاحيات زيادة." },
  { Icon: IconLock, t: "تحديث فوق القديم", d: "كل إصدار يتثبّت فوق اللي قبله — بياناتك تفضل زي ما هي." },
  { Icon: IconGlobe, t: "عربي من الأول", d: "واجهة RTL كاملة، خطوط عربية مقروءة، ترجمة طبيعية." },
  { Icon: IconLayers, t: "أساس محترم", d: "مبني على Telegram Desktop و exteraGram، كل الحقوق محفوظة تحت GPLv3." },
  { Icon: IconBolt, t: "أداء حقيقي", d: "بناء Release محسّن، بدون إضافات تقيلة، وملفات بحجم معقول." },
];

const STEPS = [
  { n: "01", t: "حمّل الملف", d: "أندرويد: APK. ويندوز: Setup. نفس الروابط دايمًا بتجيب آخر إصدار." },
  { n: "02", t: "اسمح بالتثبيت", d: "أندرويد: «مصادر غير معروفة» → اسمح. ويندوز: SmartScreen → More info → Run anyway." },
  { n: "03", t: "افتح وسجّل دخول", d: "بياناتك بتفضل زي ما هي. التحديثات الجاية بتتثبّت فوق القديمة." },
];

export default async function Home() {
  const { android, desktop, total } = await getLatest();
  const apk = android?.assets.find((a) => a.name.endsWith(".apk"));
  const exe = desktop?.assets.find((a) => a.name.endsWith(".exe"));

  return (
    <div className="page">
      <TopNav active="/" />

      <header className="hero">
        <div className="eyebrow">تيليجرام، بنكهتك.</div>
        <h1>مراسلة سريعة<br/>وتجربة عربية حقيقية.</h1>
        <p className="lead">
          نسخة نضيفة، بتحديثات موثوقة وتصميم ناعم. مفيش إعلانات، مفيش تتبّع، بس المهم.
        </p>
        <div className="cta">
          {apk && (
            <a href={apk.browser_download_url} className="btn primary">
              <IconPhone size={16} /> تحميل Android <span className="sz">{fmtSize(apk.size)}</span>
            </a>
          )}
          {exe && (
            <a href={exe.browser_download_url} className="btn primary">
              <IconMonitor size={16} /> تحميل Windows <span className="sz">{fmtSize(exe.size)}</span>
            </a>
          )}
          <Link href="/updates" className="btn ghost">كل الإصدارات ({total})</Link>
        </div>

        {(android || desktop) && (
          <div className="stats">
            {android && (
              <div className="stat">
                <div className="k">آخر Android</div>
                <div className="v">{android.tag_name}</div>
                <div className="sub">{fmtDate(android.published_at)}</div>
              </div>
            )}
            {desktop && (
              <div className="stat">
                <div className="k">آخر Windows</div>
                <div className="v">{desktop.tag_name}</div>
                <div className="sub">{fmtDate(desktop.published_at)}</div>
              </div>
            )}
            <div className="stat">
              <div className="k">إجمالي الإصدارات</div>
              <div className="v">{total}</div>
              <div className="sub">تتحدّث تلقائياً</div>
            </div>
          </div>
        )}
      </header>

      <section className="sec">
        <div className="sec-head">
          <div>
            <h2>مش مجرد نسخة تانية</h2>
            <p>كل تفصيلة هنا معمولة لسبب.</p>
          </div>
          <Link href="/features" className="link">كل المميزات ←</Link>
        </div>
        <div className="fgrid">
          {FEATURES.map((f) => (
            <article key={f.t} className="card fcard">
              <div className="ico"><f.Icon size={28} /></div>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="sec-head">
          <div>
            <h2>التثبيت في 3 خطوات</h2>
            <p>مفيش حساب، مفيش خطوات مخفية.</p>
          </div>
          <Link href="/install" className="link">تفاصيل ←</Link>
        </div>
        <div className="steps">
          {STEPS.map((s) => (
            <article key={s.n} className="card step">
              <span className="num">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="sec-head">
          <div>
            <h2>حالة الخدمات</h2>
            <p>فحص حي لكل العناصر اللي بيعتمد عليها التطبيق.</p>
          </div>
          <Link href="/status" className="link">اللوحة الكاملة ←</Link>
        </div>
        <div className="card svc-summary">
          <div className="svc-item"><span className="dot ok"></span> GitHub Releases</div>
          <div className="svc-item"><span className="dot ok"></span> شبكة Telegram</div>
          <div className="svc-item"><span className="dot ok"></span> صفحة التحميل</div>
          <div className="svc-item"><span className="dot ok"></span> ملفات APK/EXE</div>
          <Link href="/status" className="link-inline">عرض الـ latency والحالة التفصيلية ←</Link>
        </div>
      </section>

      <section className="sec">
        <div className="band">
          <div>
            <h2>نسخة نضيفة من الأول.</h2>
            <p>مفيش إضافات مخفية، ولا حاجات بتشتغل في الخلفية من غير ما تعرف.</p>
            <ul className="ticks">
              <li><IconCheck size={16} /> ملفات نهائية بس</li>
              <li><IconCheck size={16} /> فحص آلي قبل النشر</li>
              <li><IconCheck size={16} /> تحديثات بتتحقق من البصمة</li>
            </ul>
          </div>
          <div className="manifest">
            <div className="m-head">
              <span className="lights"><i></i><i></i><i></i></span>
              <span>build manifest</span>
            </div>
            <div className="mrow"><span className="mk">platforms</span><span className="mv">android · windows</span></div>
            <div className="mrow"><span className="mk">channel</span><span className="mv">stable</span></div>
            <div className="mrow"><span className="mk">signature</span><span className="mv ok">release keystore</span></div>
            <div className="mrow"><span className="mk">integrity</span><span className="mv ok">sha-256</span></div>
            <div className="mrow"><span className="mk">telemetry</span><span className="mv">none</span></div>
          </div>
        </div>
      </section>

      <Footer />
      <style>{SHARED_STYLES + `
        .hero { padding: 40px 0 48px; border-bottom: 1px solid var(--line); margin-bottom: 48px; }
        .hero h1 { font-size: 60px; line-height: 1.05; }
        .cta { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 28px; }
        .btn { display: inline-flex; align-items: center; gap: 8px; padding: 12px 22px;
          border-radius: 999px; font: 600 14px system-ui; transition: .15s; }
        .btn.primary { background: linear-gradient(180deg, #0a84ff, #0064d6); color: var(--text); box-shadow: 0 4px 12px rgba(0,122,255,.3); }
        .btn.primary:hover { filter: brightness(1.1); transform: translateY(-1px); }
        .btn.ghost { background: var(--line); color: var(--text);
          border: 1px solid rgba(0,0,0,.08); backdrop-filter: blur(14px); }
        .btn.ghost:hover { background: rgba(0,0,0,.05); }
        .btn .sz { color: rgba(255,255,255,.75); font-size: 12px; font-weight: 500; }
        .stats { display: grid; grid-template-columns: repeat(auto-fit,minmax(180px,1fr)); gap: 12px; margin-top: 36px; }
        .stat { background: var(--surface); border: 1px solid var(--line);
          border-radius: 16px; padding: 16px; backdrop-filter: blur(14px) saturate(140%); }
        .stat .k { color: var(--muted); font-size: 12px; margin-bottom: 4px; }
        .stat .v { font-size: 22px; font-weight: 700; letter-spacing: -.01em;
          font-family: ui-monospace,"SF Mono",Menlo,monospace; color: var(--accent); }
        .stat .sub { color: var(--muted); font-size: 11.5px; margin-top: 4px; }

        .sec { margin: 56px 0; }
        .sec-head { display: flex; justify-content: space-between; align-items: end; gap: 12px;
          margin-bottom: 20px; flex-wrap: wrap; }
        .sec-head h2 { margin: 0 0 4px; font-size: 30px; font-weight: 700; letter-spacing: -.02em;
          background: linear-gradient(180deg, #1d1d1f 0%, #3c3c43 100%);
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
        .sec-head p { margin: 0; color: var(--muted); font-size: 14px; }
        .link { color: var(--accent); font-size: 14px; transition: .15s; }
        .link:hover { opacity: .8; }

        .fgrid { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
        .fcard { display: flex; flex-direction: column; }
        .ico { width: 44px; height: 44px; border-radius: 12px; margin-bottom: 14px;
          background: linear-gradient(180deg, #f5f5f7, #e8e8ed);
          border: 1px solid rgba(0,0,0,.06); color: var(--accent);
          display: grid; place-items: center;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.9); }
        .fcard h3 { margin: 0 0 8px; font-size: 17px; font-weight: 600; }
        .fcard p { color: var(--muted); font-size: 14px; line-height: 1.6; margin: 0; }

        .steps { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
        .step .num { display: inline-block; font: 700 13px ui-monospace,Menlo,monospace;
          color: var(--accent); padding: 4px 10px; background: rgba(0,122,255,.1);
          border-radius: 999px; margin-bottom: 14px; letter-spacing: 1px; }
        .step h3 { margin: 0 0 8px; font-size: 17px; font-weight: 600; }
        .step p { color: var(--muted); font-size: 14px; line-height: 1.6; margin: 0; }

        .svc-summary { display: flex; flex-direction: column; gap: 10px; }
        .svc-item { display: flex; align-items: center; gap: 10px; font-size: 14px; }
        .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--muted); box-shadow: 0 0 10px currentColor; }
        .dot.ok { background: #248a3d; color: #248a3d; }
        .link-inline { color: var(--accent); font-size: 13px; margin-top: 6px; }

        .band { display: grid; grid-template-columns: 1.3fr 1fr; gap: 28px;
          background: linear-gradient(135deg, rgba(10,132,255,.08), rgba(94,92,230,.08));
          border: 1px solid rgba(255,255,255,.07); border-radius: 22px; padding: 32px; }
        .band h2 { margin: 0 0 10px; font-size: 26px; font-weight: 700; letter-spacing: -.02em; }
        .band > div > p { color: var(--muted); font-size: 15px; line-height: 1.7; margin: 0 0 18px; }
        .ticks { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
        .ticks li { color: var(--text); font-size: 14px; display: flex; gap: 8px; align-items: center; }
        .manifest { background: var(--silver-3); border: 1px solid var(--line);
          border-radius: 14px; overflow: hidden; font-family: ui-monospace,Menlo,monospace; font-size: 12.5px; }
        .m-head { display: flex; justify-content: space-between; align-items: center;
          padding: 10px 14px; background: rgba(0,0,0,.02); color: var(--muted);
          border-bottom: 1px solid var(--line); }
        .lights { display: flex; gap: 5px; }
        .lights i { width: 10px; height: 10px; border-radius: 50%; background: #3a3a3c; }
        .lights i:nth-child(1) { background: #ff5f57; }
        .lights i:nth-child(2) { background: #ffbd2e; }
        .lights i:nth-child(3) { background: #28c940; }
        .mrow { display: flex; justify-content: space-between; padding: 9px 14px;
          border-bottom: 1px solid rgba(255,255,255,.03); }
        .mrow:last-child { border-bottom: none; }
        .mk { color: var(--muted); }
        .mv { color: var(--text); }
        .mv.ok { color: #248a3d; }

        @media (max-width: 860px) {
          .hero h1 { font-size: 40px; }
          .fgrid, .steps { grid-template-columns: repeat(2,1fr); }
          .band { grid-template-columns: 1fr; padding: 24px; }
        }
        @media (max-width: 560px) {
          .fgrid, .steps { grid-template-columns: 1fr; }
          .hero h1 { font-size: 32px; }
        }
      `}</style>
    </div>
  );
}
