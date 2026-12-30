import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

const pretendard = localFont({
  src: "./PretendardVariable.woff2",
  weight: "45 920",
  display: "swap",
  variable: "--font-pretendard",
});

// 로고("핀구") 전용. 사용 조건은 public/licenses/THIRD-PARTY-NOTICES.txt 참고
const giants = localFont({
  src: "./fonts/Giants-Bold.woff2",
  weight: "700",
  display: "swap",
  variable: "--font-giants",
});

export const metadata: Metadata = {
  title: "핀구 : 하루 5분 투자학습",
  description: "핀구와 함께 하루 5분, 게임처럼 투자 공부를 시작해요.",
  icons: {
    icon: "/favicon.ico",
  },
  verification: {
    google: [
      "eLU4yIrkHBhn1KiFge0fZBk5b6FsjQr8uSihW04a3pY",
      "48ZJxgQabdBZah3QZ08dkCgM1HnQnsnmHa8UaLgzc68",
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${pretendard.variable} ${giants.variable}`}>
      <body>{children}</body>
      <Script
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7019952761112111`}
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
    </html>
  );
}
