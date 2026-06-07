import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_KR } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { KakaoButton } from "@/components/common/KakaoButton";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "헨더슨 - 프리미엄 사각 싱크볼",
  description: "직선의 완성, 프리미엄 사각 싱크볼 헨더슨. SUS304 스테인리스, 언더마운트 설계, 완벽한 소음 차단.",
  keywords: ["싱크볼", "사각싱크볼", "주방용품", "스테인리스", "싱크대"],
  openGraph: {
    title: "헨더슨 - 프리미엄 사각 싱크볼",
    description: "직선의 완성, 프리미엄 사각 싱크볼 헨더슨",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
        <KakaoButton variant="floating" />
      </body>
    </html>
  );
}
