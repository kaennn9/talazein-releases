import { TopNav, Footer, SHARED_STYLES } from "../_shared/nav";
import {
  IconUpdate, IconShield, IconLock, IconGlobe, IconLayers, IconBolt,
} from "../_shared/icons";

const FEATURES = [
  {
    Icon: IconUpdate,
    title: "تحديثات من غير وجع",
    desc: "التطبيق بيشوف آخر إصدار، ويعرض «تحديث الآن» أو «تأجيل»، وبيتحقق من البصمة قبل ما يثبّت. مفيش تحديث عشوائي.",
    flow: [["فحص الإصدار", "تلقائي"], ["تنزيل عند الطلب", "باختيارك"], ["تحقق SHA-256", "قبل التثبيت"]] as const,
    big: true,
  },
  {
    Icon: IconShield,
    title: "خصوصية بلا إضافات",
    desc: "مفيش إعلانات، مفيش تتبّع، ومفيش صلاحيات زيادة. التطبيق بيعمل اللي المفروض يعمله وخلاص.",
    zeros: [["0", "إعلانات"], ["0", "تتبّع"], ["0", "صلاحيات زيادة"]] as const,
    big: true,
  },
  { Icon: IconLock, title: "تحديث فوق القديم",
    desc: "كل إصدار بيتثبّت فوق اللي قبله على أندرويد، وبياناتك تفضل زي ما هي — من غير مسح أو إعداد من الأول." },
  { Icon: IconGlobe, title: "عربي من الأول",
    desc: "واجهة RTL كاملة، خطوط عربية مقروءة، وتفاصيل مش مترجمة حرفيًا." },
  { Icon: IconLayers, title: "مبني على أساس محترم",
    desc: "مبني على Telegram Desktop و exteraGram، وكل حقوقهم محفوظة تحت GPLv3. الهوية جديدة، الأساس مش مخفي.",
    big: true },
  { Icon: IconBolt, title: "أداء",
    desc: "بناء Release محسّن، بدون إضافات تقيلة، وملفات بحجم معقول." },
];

export default function FeaturesPage() {
  return (
    <div className="page">
      <TopNav active="/features" />
      <header className="hero">
        <div className="eyebrow">ليه telenex</div>
        <h1>مش مجرد نسخة تانية.</h1>
        <p className="lead">
          كل تفصيلة هنا معمولة لسبب: ثبات النسخة، سرعة الوصول، وتجربة عربية حقيقية.
        </p>
      </header>

      <main className="grid">
        {FEATURES.map((f) => (
          <article key={f.title} className={`card ${f.big ? "big" : ""}`}>
            <div className="ico"><f.Icon size={28} /></div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
            {f.flow && (
              <div className="flow">
                {f.flow.map(([k, v]) => (
                  <div key={k} className="row"><span>{k}</span><span className="tag">{v}</span></div>
                ))}
              </div>
            )}
            {f.zeros && (
              <div className="zeros">
                {f.zeros.map(([n, l]) => (
                  <div key={l}><b>{n}</b><span>{l}</span></div>
                ))}
              </div>
            )}
          </article>
        ))}
      </main>

      <Footer />
      <style>{SHARED_STYLES + `
        .grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
        .card.big { grid-column: span 2; }
        .ico { width: 46px; height: 46px; border-radius: 13px; margin-bottom: 14px;
          background: linear-gradient(180deg, #f5f5f7, #e8e8ed);
          border: 1px solid rgba(0,0,0,.06); color: var(--accent);
          display: grid; place-items: center;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.9); }
        .card h3 { margin: 0 0 8px; font-size: 19px; font-weight: 600; letter-spacing: -.01em; }
        .card p { color: var(--muted); margin: 0; font-size: 14.5px; line-height: 1.65; }
        .flow { margin-top: 20px; display: flex; flex-direction: column; gap: 10px; }
        .row { display: flex; justify-content: space-between; align-items: center;
          padding: 10px 14px; background: var(--silver-2); border-radius: 12px;
          border: 1px solid var(--line); font-size: 13px; }
        .tag { background: rgba(0,122,255,.1); color: var(--accent); padding: 3px 9px;
          border-radius: 999px; font-size: 11px; font-weight: 600; }
        .zeros { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; margin-top: 20px; }
        .zeros div { text-align: center; padding: 14px 10px; background: var(--silver-2);
          border-radius: 12px; border: 1px solid var(--line); }
        .zeros b { display: block; font-size: 30px; font-weight: 700; color: var(--accent);
          letter-spacing: -.02em; margin-bottom: 2px; }
        .zeros span { color: var(--muted); font-size: 11.5px; }
        @media (max-width: 860px) {
          .grid { grid-template-columns: repeat(2,1fr); }
          .card.big { grid-column: span 2; }
        }
        @media (max-width: 560px) {
          .grid { grid-template-columns: 1fr; }
          .card.big { grid-column: span 1; }
        }
      `}</style>
    </div>
  );
}
