import type { Metadata } from "next";
import { asset } from "../lib/model";
import localFont from "next/font/local";
import "./style.css";
const sans = localFont({
  src: "../public/fonts/manrope-latin.woff2",
  weight: "200 800",
  variable: "--font-sans",
  display: "swap",
});
const serif = localFont({
  src: [
    {
      path: "../public/fonts/instrument-serif.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/instrument-serif-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-editorial",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  icons: { icon: asset("/brand/favicon.svg") },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={sans.variable + " " + serif.variable}>
      <body>{children}</body>
    </html>
  );
}
