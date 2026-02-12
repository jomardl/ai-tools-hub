import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Tool Finder Quiz - Get Personalized Recommendations",
  description:
    "Answer 5 quick questions and get personalized AI tool recommendations for your profession. Free, instant results.",
  openGraph: {
    images: [
      {
        url: "/api/og?title=AI+Tool+Finder+Quiz&subtitle=Get+personalized+AI+tool+recommendations+in+60+seconds&type=quiz",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function FindYourToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
