import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  weight: "100 900",
  variable: "--font-inter",
});

const archivo = localFont({
  src: "./fonts/Archivo.woff2",
  weight: "100 900",
  variable: "--font-archivo",
});

const ibmPlexMono = localFont({
  src: [
    { path: "./fonts/PlexMono-400.woff2", weight: "400" },
    { path: "./fonts/PlexMono-500.woff2", weight: "500" },
  ],
  preload: false,
  variable: "--font-plex-mono",
});

const isPreviewDeployment =
  Boolean(process.env.VERCEL_ENV) &&
  process.env.VERCEL_ENV !== "production";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "SMMIPL | Molding Excellence, Shaping Futures",
  description:
    "Precision tooling, technical injection molding, and micro-tolerance component manufacturing.",
  robots: isPreviewDeployment
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    siteName: siteConfig.name,
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${archivo.variable} ${ibmPlexMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-paper text-ink font-body"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
