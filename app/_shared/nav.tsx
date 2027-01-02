import Link from "next/link";
import Image from "next/image";

export function TopNav({ active }: { active?: string }) {
  const items: { href: string; label: string }[] = [
    { href: "/", label: "الرئيسية" },
    { href: "/features", label: "المميزات" },
    { href: "/install", label: "التثبيت" },
    { href: "/status", label: "الحالة" },
    { href: "/updates", label: "التحديثات" },
    { href: "/plugins", label: "Plugins" },
  ];
  return (
    <nav className="topnav">
      <Link href="/" className="brand">
        <Image src="/logo.png" alt="telenex" width={34} height={34} priority className="brand-logo" />
        <span className="brand-name">telenex</span>
      </Link>
      <div className="navlinks">
        {items.map((i) => (
          <Link key={i.href} href={i.href} className={active === i.href ? "active" : ""}>
            {i.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export const SHARED_STYLES = `
  :root {
    color-scheme: light;
    --bg: #f2f2f4;
    --surface: rgba(255,255,255,.72);
    --surface-2: rgba(255,255,255,.55);
    --line: rgba(60,60,67,.12);
    --line-2: rgba(60,60,67,.06);
    --text: #1d1d1f;
    --muted: #6e6e73;
    --accent: #007aff;
    --silver-1: #f5f5f7;
    --silver-2: #e8e8ed;
    --silver-3: #c7c7cc;
    --silver-4: #aeaeb2;
    --shadow-sm: 0 1px 2px rgba(0,0,0,.04), 0 1px 1px rgba(0,0,0,.03);
    --shadow-md: 0 8px 28px -12px rgba(0,0,0,.14), 0 2px 6px rgba(0,0,0,.05);
    --shadow-lg: 0 24px 60px -18px rgba(0,0,0,.18), 0 8px 20px -8px rgba(0,0,0,.08);
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display","SF Pro Text","Helvetica Neue",
      Segoe UI, Roboto, "Noto Naskh Arabic", system-ui, sans-serif;
    -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
    letter-spacing: -0.005em;
  }
  body {
    min-height: 100vh;
    background:
      radial-gradient(1100px 500px at 90% -10%, rgba(0,122,255,.06), transparent 60%),
      radial-gradient(900px 500px at -10% 20%, rgba(175,82,222,.045), transparent 60%),
      linear-gradient(180deg, #f6f6f8 0%, #ececf0 100%);
    background-attachment: fixed;
  }
  a { color: inherit; text-decoration: none; }

  .emoji { font-family: "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;
    font-style: normal; display: inline-block; line-height: 1; }

  code { background: var(--silver-2); padding: 2px 8px; border-radius: 6px;
    font: 500 12px ui-monospace,"SF Mono",Menlo,Consolas,monospace; color: #3a3a3c; }

  .page { max-width: 1080px; margin: 0 auto; padding: 16px 20px 80px; }

  /* Silver glass nav — floating pill */
  .topnav {
    position: sticky; top: 14px; z-index: 50;
    display: flex; justify-content: space-between; align-items: center; gap: 12px;
    padding: 9px 16px; margin: 0 auto 36px;
    background: linear-gradient(180deg, rgba(255,255,255,.85), rgba(255,255,255,.65));
    border: 1px solid rgba(255,255,255,.9);
    box-shadow: var(--shadow-md), inset 0 1px 0 rgba(255,255,255,.9);
    border-radius: 999px;
    backdrop-filter: blur(24px) saturate(180%);
    -webkit-backdrop-filter: blur(24px) saturate(180%);
    flex-wrap: wrap;
  }
  .brand { display: flex; align-items: center; gap: 10px; }
  .brand-logo { border-radius: 9px;
    box-shadow: 0 1px 2px rgba(0,0,0,.08), inset 0 0 0 .5px rgba(255,255,255,.6); }
  .brand-name { font-weight: 600; font-size: 16px; letter-spacing: -.02em; color: var(--text); }
  .navlinks { display: flex; gap: 2px; flex-wrap: wrap; }
  .navlinks a { padding: 7px 14px; border-radius: 999px; font-size: 13.5px; font-weight: 500;
    color: var(--muted); transition: all .18s cubic-bezier(.4,0,.2,1); }
  .navlinks a:hover { background: rgba(0,0,0,.04); color: var(--text); }
  .navlinks a.active {
    background: linear-gradient(180deg, #ffffff, #f2f2f4);
    color: var(--text);
    box-shadow: 0 1px 2px rgba(0,0,0,.08), inset 0 0 0 .5px rgba(0,0,0,.06);
  }

  /* Hero */
  .hero { padding: 40px 0 36px; }
  .eyebrow { color: var(--muted); font-size: 13px; font-weight: 500; margin-bottom: 12px;
    letter-spacing: .02em; }
  .hero h1 {
    margin: 0 0 14px; font-size: 56px; letter-spacing: -.035em; font-weight: 700;
    line-height: 1.05; color: var(--text);
    background: linear-gradient(180deg, #1d1d1f 0%, #3c3c43 100%);
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
  }
  .lead { color: var(--muted); font-size: 18px; margin: 0; max-width: 560px; line-height: 1.5;
    font-weight: 400; }

  /* Cards — silver glass */
  .card {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 20px;
    padding: 22px;
    backdrop-filter: blur(16px) saturate(160%);
    -webkit-backdrop-filter: blur(16px) saturate(160%);
    box-shadow: var(--shadow-sm), inset 0 1px 0 rgba(255,255,255,.7);
    transition: transform .2s cubic-bezier(.4,0,.2,1), box-shadow .2s, border-color .2s;
  }
  .card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md), inset 0 1px 0 rgba(255,255,255,.7); }

  /* Silver panel for headers & hero features */
  .silver {
    background: linear-gradient(180deg, #ffffff 0%, #ececf0 100%);
    border: 1px solid rgba(255,255,255,.9);
    box-shadow:
      0 12px 32px -14px rgba(0,0,0,.12),
      0 2px 6px rgba(0,0,0,.04),
      inset 0 1px 0 rgba(255,255,255,1),
      inset 0 -1px 0 rgba(0,0,0,.04);
    border-radius: 22px;
  }

  /* Buttons — iOS style */
  .btn { display: inline-flex; align-items: center; gap: 7px;
    padding: 11px 20px; border-radius: 999px;
    font: 600 14px -apple-system,system-ui; letter-spacing: -.01em;
    transition: all .18s cubic-bezier(.4,0,.2,1); cursor: pointer;
    border: none; }
  .btn:active { transform: scale(0.97); }
  .btn.primary {
    background: linear-gradient(180deg, #0a84ff, #0064d6);
    color: #fff;
    box-shadow: 0 4px 12px rgba(0,122,255,.3), inset 0 1px 0 rgba(255,255,255,.2);
  }
  .btn.primary:hover { filter: brightness(1.05); transform: translateY(-1px); }
  .btn.ghost {
    background: linear-gradient(180deg, #ffffff, #f2f2f4);
    color: var(--text);
    box-shadow: var(--shadow-sm), inset 0 0 0 .5px rgba(0,0,0,.08);
  }
  .btn.ghost:hover { background: linear-gradient(180deg, #ffffff, #e8e8ed); }
  .btn .sz { color: rgba(255,255,255,.75); font-size: 11.5px; font-weight: 500;
    margin-inline-start: 2px; }
  .btn.ghost .sz { color: var(--muted); }

  /* Section */
  .sec { margin: 56px 0; }
  .sec-head { display: flex; justify-content: space-between; align-items: end; gap: 12px;
    margin-bottom: 22px; flex-wrap: wrap; }
  .sec-head h2 { margin: 0 0 4px; font-size: 32px; font-weight: 700; letter-spacing: -.028em;
    color: var(--text); }
  .sec-head p { margin: 0; color: var(--muted); font-size: 15px; }
  .link { color: var(--accent); font-size: 14px; font-weight: 500; transition: opacity .15s; }
  .link:hover { opacity: .7; }

  /* Pills */
  .pill { padding: 4px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 600;
    letter-spacing: .01em; }
  .pill.android { background: rgba(48,209,88,.15); color: #248a3d; }
  .pill.desktop { background: rgba(0,122,255,.12); color: #0040dd; }
  .pill.other { background: var(--silver-2); color: var(--muted); }
  .pill.warn { background: rgba(255,149,0,.15); color: #b25000; }

  /* Footer */
  .bottom { margin-top: 80px; padding: 28px 0; border-top: 1px solid var(--line-2);
    color: var(--muted); font-size: 13px;
    display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }

  @media (max-width: 640px) {
    .hero h1 { font-size: 38px; }
    .sec-head h2 { font-size: 24px; }
    .page { padding: 12px 14px 60px; }
    .topnav { padding: 8px 12px; top: 8px; }
    .navlinks a { padding: 6px 10px; font-size: 12.5px; }
  }
`;

export function Footer() {
  return (
    <footer className="bottom">
      <span>© {new Date().getFullYear()} telenex — مبني على Telegram · GPLv3</span>
      <span>
        <a href="https://github.com/kaennn9/talazein-releases">المستودع</a>
      </span>
    </footer>
  );
}
