import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Control Center",
  description: "self-hosted インフラ監視ダッシュボード",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // next/font/googleはビルド時にネットワーク取得が必要でDockerビルドが不安定になるため、
  // システムフォントスタックを使う。
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full bg-gray-950 font-sans">{children}</body>
    </html>
  );
}
