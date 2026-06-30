import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GrowStory · 每天一个成长故事",
  description: "用 10 分钟，通过故事陪孩子成长",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
