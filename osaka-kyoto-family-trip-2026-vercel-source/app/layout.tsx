import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "大阪・京都｜家族歡樂之旅 2026",
  description: "2026 年 9 月大阪・京都 6 天 5 夜家庭旅行手帳。",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant"><body>{children}</body></html>;
}
