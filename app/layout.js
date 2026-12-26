import localFont from "next/font/local";
import { SITE } from "../lib/content";
import "./globals.css";

const bricolage = localFont({ src: "../fonts/bricolage-grotesque.woff2", weight: "200 800", display: "swap", variable: "--font" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: { title: SITE.title, description: SITE.description, url: "/", siteName: SITE.name, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#000F21" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body>{children}</body>
    </html>
  );
}
