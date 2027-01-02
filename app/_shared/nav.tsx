import Link from "next/link";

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
        <span className="logo">t</span>
        <span>telenex</span>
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
  :root { color-scheme: dark; }
  html, body { margin: 0; padding: 0; background: #08090b; color: #f2f2f7;
    font-family: -apple-system,"SF Pro Text","Helvetica Neue",Segoe UI,Roboto,"Noto Naskh Arabic",system-ui,sans-serif; }
  .emoji { font-family: "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",EmojiOne Color,sans-serif;
    font-style: normal; display: inline-block; line-height: 1; }
  body { background:
    radial-gradient(1200px 500px at 85% -10%, rgba(10,132,255,.18), transparent 60%),
    radial-gradient(900px 400px at -10% 10%, rgba(94,92,230,.18), transparent 60%),
    #08090b; min-height: 100vh; }
  a { color: inherit; text-decoration: none; }
  code { background: rgba(127,127,127,.18); padding: 2px 7px; border-radius: 7px;
    font: 500 12px ui-monospace,"SF Mono",Menlo,Consolas,monospace; }
  .page { max-width: 1040px; margin: 0 auto; padding: 24px 20px 80px; }
  .topnav { display: flex; justify-content: space-between; align-items: center; gap: 12px;
    padding: 12px 0 24px; border-bottom: 1px solid rgba(255,255,255,.06); margin-bottom: 36px;
    flex-wrap: wrap; }
  .brand { display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 17px; }
  .logo { width: 34px; height: 34px; border-radius: 11px;
    background: linear-gradient(135deg, #0a84ff, #5e5ce6);
    display: grid; place-items: center; color: #fff; font-weight: 700;
    box-shadow: 0 6px 20px rgba(10,132,255,.4), inset 0 0 0 .5px rgba(255,255,255,.3); }
  .navlinks { display: flex; gap: 4px; flex-wrap: wrap; }
  .navlinks a { padding: 7px 12px; border-radius: 999px; font-size: 14px; opacity: .75; transition: .15s; }
  .navlinks a:hover { opacity: 1; background: rgba(255,255,255,.04); }
  .navlinks a.active { background: rgba(10,132,255,.14); color: #6ab3ff; opacity: 1; }
  .hero { padding: 20px 0 40px; border-bottom: 1px solid rgba(255,255,255,.06); margin-bottom: 36px; }
  .eyebrow { color: #9a9aa3; font-size: 13px; margin-bottom: 8px; }
  .hero h1 { margin: 0 0 12px; font-size: 48px; letter-spacing: -.03em; font-weight: 700;
    background: linear-gradient(135deg,#fff,#6ab3ff 140%);
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
  .lead { color: #9a9aa3; font-size: 17px; margin: 0; max-width: 560px; }
  .card { background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.06);
    border-radius: 18px; padding: 22px; backdrop-filter: blur(14px) saturate(140%);
    transition: transform .18s, border-color .18s; }
  .card:hover { transform: translateY(-2px); border-color: rgba(255,255,255,.12); }
  .bottom { margin-top: 60px; padding: 24px 0;
    border-top: 1px solid rgba(255,255,255,.06);
    color: #9a9aa3; font-size: 13px;
    display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
  @media (max-width: 640px) {
    .hero h1 { font-size: 34px; }
    .page { padding: 20px 16px 60px; }
  }
`;

export function Footer() {
  return (
    <footer className="bottom">
      <span>© {new Date().getFullYear()} telenex</span>
      <span>
        <a href="https://github.com/kaennn9/talazein-releases">المستودع</a>
      </span>
    </footer>
  );
}
