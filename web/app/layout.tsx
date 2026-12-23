import type { Metadata, Viewport } from "next";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "gspeak studio - Text to Speech in 82 Languages",
    template: `%s · ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "text to speech",
    "TTS",
    "gspeak",
    "gtts",
    "Google TTS",
    "speech synthesis",
    "MP3",
    "translate",
    "language",
    "Next.js",
  ],
  authors: [{ name: "GlobalTechInfo", url: "https://github.com/GlobalTechInfo" }],
  creator: "GlobalTechInfo",
  category: "technology",
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg", apple: "/icon-512.png" },
  openGraph: {
    title: "gspeak studio - Give your text a voice",
    description: siteDescription,
    type: "website",
    siteName,
    url: "/",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "gspeak studio - Give your text a voice",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "gspeak studio - Give your text a voice",
    description: siteDescription,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1110",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
