import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { AmbientBlobs } from "@/components/OrganicShapes";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aisc.care"),
  title: {
    default: "AUSO (formerly AISC) | All We Ask For Is To Be Heard",
    template: "%s | AUSO (formerly AISC)",
  },
  description:
    "AUSO (formerly AISC — Autoimmune Support Club) is a global, community-driven emotional support group for people living with autoimmune diseases and chronic illnesses. Join a quiet place where you are seen, heard, and held.",
  keywords: [
    "AUSO",
    "AUSO (formerly AISC)",
    "AISC",
    "Autoimmune Support Club",
    "autoimmune disease support",
    "chronic illness community",
    "autoimmune support group",
    "chronic pain support",
    "invisible illness",
    "autoimmune awareness",
    "ts",
    "tourette syndrome",
    "turner syndrome",
  ],
  authors: [{ name: "AUSO (formerly AISC)" }],
  creator: "AUSO (formerly AISC)",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aisc.care",
    title: "AUSO (formerly AISC)",
    description:
      "AUSO (formerly AISC) — Community-driven emotional support for people living with autoimmune diseases.",
    siteName: "AUSO (formerly AISC)",
  },
  twitter: {
    card: "summary_large_image",
    title: "AUSO (formerly AISC)",
    description:
      "AUSO (formerly AISC) — A gentle community for those navigating the landscape of autoimmune disease.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="lenis" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${dmSans.variable} antialiased font-sans transition-colors duration-500`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <SmoothScroll>
            <AmbientBlobs />
            <Navigation />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
