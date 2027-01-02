"use client";

import { useState } from "react";

interface Plugin {
  id: string;
  name: string;
  platform: "android" | "desktop";
  icon: string;
  version: string;
  desc: string;
  file: string;
}

const PLUGINS: Plugin[] = [
  { id: "copy_manager_pro_android", name: "Copy Manager Pro", platform: "android", icon: "🧲", version: "1.0.0",
    desc: "ناسخ صامت ومرن للرسائل بين القنوات. يحفظ الحالة على القرص، يكمل بعد قفل البرنامج أو انقطاع النت، ويحترم حدود السيرفر بدون إشعارات مزعجة.",
    file: "copy_manager_pro_android.plugin" },
  { id: "copy_manager_pro_desktop", name: "Copy Manager Pro", platform: "desktop", icon: "🧲", version: "1.0.0",
    desc: "نفس Copy Manager Pro للـ Desktop — بلوحة تحكم زجاجية بتصميم iOS مع تقدم مباشر وأزرار Pause/Resume/Cancel.",
    file: "copy_manager_pro_desktop.plugin" },
  { id: "ios_theme_android", name: "iOS Theme", platform: "android", icon: "✨", version: "1.2.0",
    desc: "تدرجات ألوان iOS ناعمة على كل التطبيق: الحوارات، Bubbles، Navigation. اختيار اللون بضغطة واحدة من Drawer.",
    file: "ios_theme_android.plugin" },
  { id: "ios_theme_desktop", name: "iOS Theme", platform: "desktop", icon: "✨", version: "2.2.0",
    desc: "بيولّد ملف .tdesktop-theme يغيّر شكل Telegram Desktop كله (chat list, bubbles, nav bar). بدون rebuild.",
    file: "ios_theme_desktop.plugin" },
  { id: "auto_translator_android", name: "Auto Translator", platform: "android", icon: "🌐", version: "1.0.0",
    desc: "بيترجم الرسائل الواردة أوتوماتيكياً لأي لغة تختارها. بيستخدم Google Translate المجاني مع cache لكل رسالة.",
    file: "auto_translator_android.plugin" },
  { id: "auto_translator_desktop", name: "Auto Translator", platform: "desktop", icon: "🌐", version: "1.0.0",
    desc: "نفس Auto Translator للـ Desktop. يحتاج صلاحية 'net' لأنه بينادي Google Translate.",
    file: "auto_translator_desktop.plugin" },
  { id: "scheduler_pro_android", name: "Scheduler Pro", platform: "android", icon: "⏰", version: "1.0.0",
    desc: "جدولة أي عدد من الرسائل لإرسالها في وقت محدد. الطابور بيتحفظ على القرص، والفشل بيُعاد مع exponential backoff.",
    file: "scheduler_pro_android.plugin" },
  { id: "scheduler_pro_desktop", name: "Scheduler Pro", platform: "desktop", icon: "⏰", version: "1.0.0",
    desc: "نفس Scheduler Pro بلوحة زجاجية iOS-style بتعرض الرسائل المجدولة والوقت المتبقي.",
    file: "scheduler_pro_desktop.plugin" },
  { id: "chat_export_pro_android", name: "Chat Export Pro", platform: "android", icon: "📦", version: "1.0.0",
    desc: "تصدير محادثة كاملة إلى ملف JSONL. resumable، بيحترم FLOOD_WAIT بصمت، ومفيش popups.",
    file: "chat_export_pro_android.plugin" },
  { id: "chat_export_pro_desktop", name: "Chat Export Pro", platform: "desktop", icon: "📦", version: "1.0.0",
    desc: "نفس Chat Export Pro للـ Desktop. يحتاج صلاحية 'fs' للكتابة على القرص.",
    file: "chat_export_pro_desktop.plugin" },
];

export default function PluginsPage() {
  const [filter, setFilter] = useState<"all" | "android" | "desktop">("all");
  const filtered = filter === "all" ? PLUGINS : PLUGINS.filter((p) => p.platform === filter);

  return (
    <>
      <header className="hero" style={{ padding: "40px 0 20px" }}>
        <h1>Plugins</h1>
        <p className="lead">إضافات جاهزة — تنصيب فوري بدون إعادة بناء.</p>
      </header>

      <div style={{ display: "flex", gap: 8, margin: "12px 0 24px", flexWrap: "wrap" }}>
        {(["all", "android", "desktop"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="btn ghost"
            style={{
              padding: "8px 14px",
              fontSize: 13,
              background: filter === f ? "var(--accent)" : "var(--card)",
              color: filter === f ? "#fff" : "var(--text)",
              border: filter === f ? "none" : "1px solid var(--line)",
            }}
          >
            {f === "all" ? "الكل" : f === "android" ? "Android" : "Desktop"}
          </button>
        ))}
      </div>

      <div className="grid">
        {filtered.map((p) => (
          <div key={p.id} className="card" style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div
                style={{
                  width: 44, height: 44, borderRadius: 14,
                  background: "linear-gradient(135deg, rgba(10,132,255,.9), rgba(94,92,230,.9))",
                  display: "grid", placeItems: "center", fontSize: 22,
                  boxShadow: "inset 0 0 0 .5px rgba(255,255,255,.25)",
                }}
              >
                {p.icon}
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{p.name}</h3>
                <span className={`pill ${p.platform}`}>{p.platform === "android" ? "Android" : "Desktop"}</span>
              </div>
            </div>
            <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.5, margin: "6px 0 14px", flex: 1 }}>
              {p.desc}
            </p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>v{p.version}</span>
              <a className="btn primary" href={`/plugins-files/${p.file}`} download style={{ padding: "8px 14px", fontSize: 13 }}>
                ⬇ تحميل
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 32 }}>
        <h3 style={{ margin: "0 0 10px", fontSize: 16, fontWeight: 600 }}>طريقة التنصيب</h3>
        <p style={{ color: "var(--muted)", fontSize: 14, margin: "0 0 8px", lineHeight: 1.6 }}>
          <b>Android:</b> نزّل ملف .plugin، افتح الإعدادات → Plugins → استيراد.
        </p>
        <p style={{ color: "var(--muted)", fontSize: 14, margin: "0 0 4px", lineHeight: 1.6 }}>
          <b>Desktop:</b> حطّه في:
        </p>
        <ul style={{ color: "var(--muted)", fontSize: 14, margin: 0, lineHeight: 1.7 }}>
          <li>Windows: <code>%APPDATA%\Talazein\plugins\</code></li>
          <li>macOS: <code>~/Library/Application Support/Talazein/plugins/</code></li>
          <li>Linux: <code>~/.local/share/Talazein/plugins/</code></li>
        </ul>
      </div>
    </>
  );
}
