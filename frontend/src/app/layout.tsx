import type { Metadata } from "next";
import "./globals.css";
import MobileBottomNav from "@/components/learner/MobileBottomNav";

export const metadata: Metadata = {
  title: "ANH SENSEI — Nền tảng tự học tiếng Nhật JLPT N5 - N3",
  description: "Tự học tiếng Nhật với Flashcard Spaced Repetition (SRS), Quiz tự động chấm và Game Ghép Thẻ 3D",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <body className="min-h-screen antialiased bg-[#FDFBF7] text-[#2C221E] pb-20 md:pb-0">
        {children}
        <MobileBottomNav />
      </body>
    </html>
  );
}

