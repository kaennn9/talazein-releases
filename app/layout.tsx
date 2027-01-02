import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Talazein — تحميل",
  description:
    "Talazein — تطبيق مراسلة سريع، عربي بالكامل، بتحديثات موثوقة. Android · Windows · Plugins.",
  metadataBase: new URL("https://talazein.vercel.app"),
};

export const viewport: Viewport = {
  themeColor: "#08090b",
  colorScheme: "dark",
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
