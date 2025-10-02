import type { Metadata } from "next";
import { Lora, Manrope } from "next/font/google";
import "./globals.css";
import PageTransition from "@/components/page-transition";

// Font setup
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// Metadata configuration
export const metadata: Metadata = {
  title: {
    default: "Ins-Trader",
    template: "%s | Ins-Trader",
  },
  description:
    "Ins-Trader is a modern platform for intelligent trading insights, powered by Next.js.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    title: "Ins-Trader",
    description:
      "Discover Ins-Trader – a platform designed for smarter, data-driven trading.",
    url: "https://ins-trader.com",
    siteName: "Ins-Trader",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ins-Trader",
    description:
      "Ins-Trader helps you trade smarter with insights powered by technology.",
    creator: "@instrader",
  },
};

// Root layout
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${lora.variable} ${manrope.variable} antialiased bg-background text-foreground`}
      >
        <PageTransition>
          {children}
        </PageTransition>
      </body>
    </html>
  );
}
