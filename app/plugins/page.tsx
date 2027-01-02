"use client";

import { useState } from "react";
import { TopNav, Footer, SHARED_STYLES } from "../_shared/nav";
import {
  IconBox, IconTranslate, IconClock, IconSparkle, IconPuzzle,
} from "../_shared/icons";

type Platform = "android" | "desktop";
interface Plugin {
  id: string;
  name: string;
  platform: Platform;
  Icon: typeof IconBox;
  version: string;
  desc: string;
  file: string;
}

const PLUGINS: Plugin[] = [
  { id: "cm_a",  name: "Copy Manager Pro", platform: "android", Icon: IconBox, version: "1.0.0",
    desc: "ناسخ صامت ومرن للرسائل بين القنوات. يحفظ الحالة على القرص، يكمل بعد قفل البرنامج أو انقطاع النت، ويحترم حدود السيرفر بدون إشعارات مزعجة.",
    file: "copy_manager_pro_android.plugin" },
  { id: "cm_d",  name: "Copy Manager Pro", platform: "desktop", Icon: IconBox, version: "1.0.0",
    desc: "نفس Copy Manager Pro للـ Desktop — بلوحة تحكم زجاجية بتصميم iOS مع تقدم مباشر وأزرار Pause/Resume/Cancel.",
    file: "copy_manager_pro_desktop.plugin" },
  { id: "th_a",  name: "iOS Theme", platform: "android", Icon: IconSparkle, version: "1.2.0",
    desc: "تدرجات ألوان iOS ناعمة على كل التطبيق: الحوارات، Bubbles، Navigation. اختيار اللون بضغطة واحدة من Drawer.",
    file: "ios_theme_android.plugin" },
  { id: "th_d",  name: "iOS Theme", platform: "desktop", Icon: IconSparkle, version: "2.2.0",
    desc: "يولّد ملف .tdesktop-theme يغيّر شكل Telegram Desktop كله (chat list, bubbles, nav bar). بدون rebuild.",
    file: "ios_theme_desktop.plugin" },
  { id: "tr_a",  name: "Auto Translator", platform: "android", Icon: IconTranslate, version: "1.0.0",
    desc: "يترجم الرسائل الواردة أوتوماتيكياً لأي لغة تختارها. يستخدم Google Translate المجاني مع cache لكل رسالة.",
    file: "auto_translator_android.plugin" },
  { id: "tr_d",  name: "Auto Translator", platform: "desktop", Icon: IconTranslate, version: "1.0.0",
    desc: "نفس Auto Translator للـ Desktop. يحتاج صلاحية 'net' لأنه ينادي Google Translate.",
    file: "auto_translator_desktop.plugin" },
  { id: "sc_a",  name: "Scheduler Pro", platform: "android", Icon: IconClock, version: "1.0.0",
    desc: "جدولة أي عدد من الرسائل لإرسالها في وقت محدد. الطابور يُحفظ على القرص، والفشل يُعاد مع exponential backoff.",
    file: "scheduler_pro_android.plugin" },
  { id: "sc_d",  name: "Scheduler Pro", platform: "desktop", Icon: IconClock, version: "1.0.0",
    desc: "نفس Scheduler Pro بلوحة زجاجية iOS-style تعرض الرسائل المجدولة والوقت المتبقي.",
    file: "scheduler_pro_desktop.plugin" },
  { id: "ex_a",  name: "Chat Export Pro", platform: "android", Icon: IconPuzzle, version: "1.0.0",
    desc: "تصدير محادثة كاملة إلى ملف JSONL. resumable، يحترم FLOOD_WAIT بصمت، ومفيش popups.",
    file: "chat_export_pro_android.plugin" },
  { id: "ex_d",  name: "Chat Export Pro", platform: "desktop", Icon: IconPuzzle, version: "1.0.0",
    desc: "نفس Chat Export Pro للـ Desktop. يحتاج صلاحية 'fs' للكتابة على القرص.",
    file: "chat_export_pro_desktop.plugin" },
];

export default function PluginsPage() {
  const [filter, setFilter] = useState<"all" | Platform>("all");
  const visible = filter === "all" ? PLUGINS : PLUGINS.filter((p) => p.platform === filter);

  return (
    <div className="page">
      <TopNav active="/plugins" />

      <header className="hero">
        <div className="eyebrow">مكتبة الإضافات</div>
        <h1>Plugins.</h1>
        <p className="lead">إضافات جاهزة — تنصيب فوري بدون إعادة بناء. كل بلاجن ملف <code>.plugin</code> واحد.</p>
      </header>

      <div className="tabs">
        {(["all", "android", "desktop"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`tab ${filter === f ? "active" : ""}`}
            type="button"
          >
            {f === "all" ? "الكل" : f === "android" ? "Android" : "Desktop"}
            <span className="count">
              {f === "all" ? PLUGINS.length : PLUGINS.filter((p) => p.platform === f).length}
            </span>
          </button>
        ))}
      </div>

      <div className="grid">
        {visible.map((p) => (
          <article key={p.id} className="card pcard">
            <div className="phead">
              <div className="ico"><p.Icon size={26} /></div>
              <div className="titles">
                <h3>{p.name}</h3>
                <span className={`pill ${p.platform}`}>{p.platform === "android" ? "Android" : "Desktop"}</span>
              </div>
            </div>
            <p className="desc">{p.desc}</p>
            <div className="foot">
              <span className="ver">v{p.version}</span>
              <a href={`/plugins-files/${p.file}`} download className="btn primary sm">
                تحميل
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="silver howto">
        <h3>التثبيت</h3>
        <div className="howrow"><b>Android:</b> نزّل ملف .plugin → افتح الإعدادات → Plugins → استيراد.</div>
        <div className="howrow"><b>Windows:</b> <code>%APPDATA%\\Talazein\\plugins\\</code></div>
        <div className="howrow"><b>macOS:</b> <code>~/Library/Application Support/Talazein/plugins/</code></div>
        <div className="howrow"><b>Linux:</b> <code>~/.local/share/Talazein/plugins/</code></div>
      </div>

      <Footer />
      <style>{SHARED_STYLES + `
        .tabs { display: inline-flex; padding: 4px; gap: 2px; border-radius: 999px;
          background: var(--silver-2); margin-bottom: 20px; }
        .tab { padding: 8px 16px; border-radius: 999px; border: none; cursor: pointer;
          font: 600 13px -apple-system,system-ui; color: var(--muted);
          background: transparent; transition: all .18s cubic-bezier(.4,0,.2,1);
          display: inline-flex; align-items: center; gap: 6px; }
        .tab:hover { color: var(--text); }
        .tab.active { background: #fff; color: var(--text);
          box-shadow: 0 1px 3px rgba(0,0,0,.08), 0 1px 1px rgba(0,0,0,.04); }
        .tab .count { background: rgba(0,0,0,.06); color: var(--muted);
          padding: 1px 7px; border-radius: 999px; font-size: 11px; font-weight: 600; }
        .tab.active .count { background: rgba(0,122,255,.12); color: var(--accent); }

        .grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(300px,1fr)); gap: 14px;
          margin-bottom: 40px; }
        .pcard { display: flex; flex-direction: column; }
        .phead { display: flex; gap: 12px; align-items: start; margin-bottom: 12px; }
        .ico { width: 48px; height: 48px; border-radius: 13px; flex-shrink: 0;
          background: linear-gradient(180deg, #f5f5f7, #e8e8ed);
          border: 1px solid rgba(0,0,0,.06); color: var(--accent);
          display: grid; place-items: center;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.9); }
        .titles h3 { margin: 0 0 4px; font-size: 16px; font-weight: 600; letter-spacing: -.01em; }
        .desc { color: var(--muted); font-size: 13.5px; line-height: 1.6; margin: 0 0 16px; flex: 1; }
        .foot { display: flex; justify-content: space-between; align-items: center;
          padding-top: 12px; border-top: 1px solid var(--line-2); }
        .ver { color: var(--muted); font-size: 12px;
          font-family: ui-monospace,"SF Mono",Menlo,monospace; }
        .btn.sm { padding: 7px 14px; font-size: 12.5px; }

        .howto { padding: 22px; }
        .howto h3 { margin: 0 0 14px; font-size: 16px; font-weight: 600; }
        .howrow { padding: 8px 0; font-size: 13.5px; color: var(--text); }
        .howrow + .howrow { border-top: 1px solid var(--line-2); }
        .howrow b { color: var(--accent); font-weight: 600; margin-inline-end: 6px; }

        @media (max-width: 560px) {
          .grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
