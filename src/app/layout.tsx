import type { Metadata } from "next";
import localFont from "next/font/local";
import { Noto_Sans_SC } from "next/font/google";
import "./globals.css";

const yati = localFont({
  src: "../fonts/YatiSans.ttf",
  variable: "--font-yati",
  weight: "100 900",
  display: "swap",
});

const notoSC = Noto_Sans_SC({
  variable: "--font-noto-sc",
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "CHS Admin",
    template: "%s · CHS Admin",
  },
  description: "Chuan Hong Seng online store admin console",
  // Staff-only console: keep it out of search engines.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${yati.variable} ${notoSC.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-[14px] text-ink">{children}</body>
    </html>
  );
}
