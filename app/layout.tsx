import type { Metadata } from "next";
import { Amiri, Geist_Mono } from "next/font/google";

import "./globals.css";
import Navbar from "./navbar/page";

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: ["400", "700"],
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
      className={`${amiri.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-amiri">
        <Navbar></Navbar>
        {children}
      </body>
    </html>
  );
}