import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "telenex — مراسلة سريعة وخاصة",
  description:
    "telenex — نسخة عربية نظيفة من Telegram بتحديثات موثوقة وتصميم iOS-style فضي.",
  metadataBase: new URL("https://talazein-two.vercel.app"),
  icons: { icon: "/logo.png", apple: "/logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#f2f2f4",
  colorScheme: "light",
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
      <body>{children}</body>
    </html>
  );
}
