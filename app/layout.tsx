import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Talazein — Fast, Private Messaging",
  description:
    "Talazein — a fast, private messaging app with auto-updates, signed builds and a plugin ecosystem. Download for Android and Desktop.",
  metadataBase: new URL("https://talazein.vercel.app"),
  openGraph: {
    title: "Talazein",
    description: "Fast, private messaging with auto-updates and plugins.",
    type: "website",
    url: "https://talazein.vercel.app",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0e",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <div className="wrap">
          <Nav />
          {children}
          <footer className="bottom">
            <span>© {new Date().getFullYear()} Talazein</span>
            <span>
              <a href="https://github.com/kaennn9/talazein-releases">GitHub</a>{" · "}
              <a href="/plugins">Plugins</a>{" · "}
              <a href="/api/update?platform=android">API</a>
            </span>
          </footer>
        </div>
      </body>
    </html>
  );
}

function Nav() {
  return (
    <nav className="top">
      <a href="/" className="brand">
        <span className="logo">t</span>
        <span>Talazein</span>
      </a>
      <ul>
        <li><a href="/">الرئيسية</a></li>
        <li><a href="/download">تحميل</a></li>
        <li><a href="/plugins">Plugins</a></li>
      </ul>
    </nav>
  );
}
