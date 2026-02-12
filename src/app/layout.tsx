import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "AI Tools Hub - Find the Best AI Tools for Your Profession",
    template: "%s | AI Tools Hub",
  },
  description:
    "Compare AI tools, find the perfect match for your workflow, and save hours every week. Interactive tool finder, side-by-side comparisons, and honest reviews.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  openGraph: {
    type: "website",
    siteName: "AI Tools Hub",
    images: [
      {
        url: "/api/og?title=AI+Tools+Hub&subtitle=Find+the+perfect+AI+tools+for+your+profession",
        width: 1200,
        height: 630,
        alt: "AI Tools Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@aitoolshub",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
