import type { Metadata } from "next";
import { Geist, Martian_Mono } from "next/font/google";
import "./globals.css";

const display = Martian_Mono({ variable: "--font-display", subsets: ["latin"], axes: ["wdth"] });
const body = Geist({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://michaelgalindez.com"),
  alternates: { canonical: "/" },
  title: "Michael Galindez — Senior Software Engineer | AI Automation & Cloud Systems",
  description:
    "Michael Galindez is a senior software engineer in Medellín, Colombia, building cloud pipelines, integrations and AI agents for US companies.",
  openGraph: { type: "website", url: "/", siteName: "Michael Galindez", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
