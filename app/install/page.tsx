import Link from "next/link";
import { TopNav, Footer, SHARED_STYLES } from "../_shared/nav";

export default function InstallPage() {
  return (
    <div className="page">
      <TopNav active="/install" />
      <header className="hero">
        <div className="eyebrow">ابدأ</div>
        <h1>التثبيت في 3 خطوات.</h1>
        <p className="lead">مفيش حساب، مفيش خطوات مخفية. اختار نظامك وامشي.</p>
      </header>

      <main className="steps">
        <article className="step">
          <span className="num">01</span>
          <h3>حمّل الملف</h3>
          <p>
            أندرويد: ملف <b>APK</b>. ويندوز: ملف <b>Setup</b>. نفس الروابط دايمًا بتجيب آخر إصدار.
          </p>
          <div className="dls">
            <Link href="/updates" className="btn primary">⬇ اختار إصدار</Link>
          </div>
        </article>
        <article className="step">
          <span className="num">02</span>
          <h3>اسمح بالتثبيت</h3>
          <p>
            أندرويد هيطلب «مصادر غير معروفة» — اسمح له. ويندوز لو ظهر SmartScreen:
            اضغط <b>More info</b> ثم <b>Run anyway</b>.
          </p>
        </article>
        <article className="step">
          <span className="num">03</span>
          <h3>افتح وسجّل دخول</h3>
          <p>بياناتك بتفضل زي ما هي. التحديثات الجاية بتتثبّت فوق النسخة القديمة.</p>
        </article>
      </main>

      <section className="band">
        <div>
          <h2>نسخة نضيفة من الأول.</h2>
          <p>
            مفيش إضافات مخفية، ولا حاجات بتشتغل في الخلفية من غير ما تعرف.
            كل إصدار بيتبني على بيئة نظيفة، وبيتفحص قبل ما يوصلك.
          </p>
          <ul className="ticks">
            <li>✓ ملفات نهائية بس — مفيش أي بيانات إضافية مطلوبة منك.</li>
            <li>✓ فحص آلي للملف قبل النشر، ونسخة واحدة واضحة لكل منصة.</li>
            <li>✓ تحديثات بتتحقق من البصمة قبل التثبيت.</li>
          </ul>
        </div>
        <div className="manifest">
          <div className="manifest-head">
            <span className="lights"><i></i><i></i><i></i></span>
            <span>build manifest</span>
          </div>
          <div className="mrow"><span className="mk">platforms</span><span className="mv">android · windows</span></div>
          <div className="mrow"><span className="mk">channel</span><span className="mv">stable</span></div>
          <div className="mrow"><span className="mk">signature</span><span className="mv ok">release keystore</span></div>
          <div className="mrow"><span className="mk">integrity</span><span className="mv ok">sha-256</span></div>
          <div className="mrow"><span className="mk">telemetry</span><span className="mv">none</span></div>
        </div>
      </section>

      <Footer />
      <style>{SHARED_STYLES + `
        .steps { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; margin-bottom: 40px; }
        .step { background: var(--surface); border: 1px solid var(--line);
          border-radius: 18px; padding: 24px; position: relative; backdrop-filter: blur(14px); }
        .step .num { display: inline-block; font: 700 14px ui-monospace,Menlo,monospace;
          color: var(--accent); padding: 4px 10px; background: rgba(0,122,255,.1);
          border-radius: 999px; margin-bottom: 14px; letter-spacing: 1px; }
        .step h3 { margin: 0 0 8px; font-size: 19px; font-weight: 600; letter-spacing: -.01em; }
        .step p { color: var(--muted); font-size: 14.5px; line-height: 1.65; margin: 0 0 14px; }
        .dls { display: flex; gap: 8px; }
        .btn { display: inline-flex; align-items: center; gap: 6px; padding: 10px 18px;
          border-radius: 999px; font: 600 13px system-ui; transition: .15s; }
        .btn.primary { background: linear-gradient(180deg, #0a84ff, #0064d6); color: var(--text); box-shadow: 0 4px 12px rgba(0,122,255,.3); }
        .btn.primary:hover { filter: brightness(1.1); }

        .band { display: grid; grid-template-columns: 1.3fr 1fr; gap: 24px;
          background: linear-gradient(135deg, rgba(10,132,255,.08), rgba(94,92,230,.08));
          border: 1px solid rgba(255,255,255,.07); border-radius: 22px; padding: 30px; }
        .band h2 { margin: 0 0 10px; font-size: 26px; font-weight: 700; letter-spacing: -.02em; }
        .band p { color: var(--muted); font-size: 15px; line-height: 1.7; margin: 0 0 18px; }
        .ticks { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
        .ticks li { color: var(--text); font-size: 14px; }
        .manifest { background: var(--silver-3); border: 1px solid var(--line);
          border-radius: 14px; overflow: hidden; font-family: ui-monospace,Menlo,monospace; font-size: 12.5px; }
        .manifest-head { display: flex; justify-content: space-between; align-items: center;
          padding: 10px 14px; background: rgba(0,0,0,.02); color: var(--muted);
          border-bottom: 1px solid var(--line); }
        .lights { display: flex; gap: 5px; }
        .lights i { width: 10px; height: 10px; border-radius: 50%; background: #3a3a3c; display: inline-block; }
        .lights i:nth-child(1) { background: #ff5f57; }
        .lights i:nth-child(2) { background: #ffbd2e; }
        .lights i:nth-child(3) { background: #28c940; }
        .mrow { display: flex; justify-content: space-between; padding: 9px 14px;
          border-bottom: 1px solid rgba(255,255,255,.03); }
        .mrow:last-child { border-bottom: none; }
        .mk { color: var(--muted); }
        .mv { color: var(--text); }
        .mv.ok { color: #248a3d; }
        @media (max-width: 760px) {
          .steps { grid-template-columns: 1fr; }
          .band { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
