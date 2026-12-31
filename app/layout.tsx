import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";
import { site } from "./data/site";

// Used by the Opinion pages and the admin portal.
const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader.woff2", style: "normal" },
    { path: "./fonts/newsreader-italic.woff2", style: "italic" },
  ],
  variable: "--font-newsreader",
  weight: "200 800",
  preload: false,
});
const publicSans = localFont({
  src: "./fonts/public-sans.woff2",
  variable: "--font-public-sans",
  weight: "100 900",
  preload: false,
});

const title = `${site.name} | Columnist, Political Analyst & Educator`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.shortBio,
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description: site.shortBio,
  },
  twitter: { card: "summary_large_image", title, description: site.shortBio },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
      className={`${newsreader.variable} ${publicSans.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}