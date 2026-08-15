import type { Metadata } from "next";
import { Cairo, Geist_Mono } from "next/font/google";

import "./globals.css";
import Navbar from "./navbar/page";
import Footer from "./footer/page";

const cairo = Cairo({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-cairo',
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "على بصيرة",
  description: "منصة دعوية إسلامية",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans" style={{ fontFamily: 'var(--font-cairo), sans-serif' }}>
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}