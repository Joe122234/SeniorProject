import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "ASEAN Youth, Law & Regional Futures",
    template: "%s | ASEAN Youth, Law & Regional Futures",
  },
  description:
    "An interactive research platform exploring how law, politics, business, and technology shape the lives of young people across Southeast Asia.",
  keywords: [
    "ASEAN",
    "youth",
    "law",
    "political science",
    "Southeast Asia",
    "research",
    "data visualization",
    "interactive",
  ],
  openGraph: {
    title: "ASEAN Youth, Law & Regional Futures",
    description:
      "Explore how ASEAN's laws, political institutions, and business environments affect young people.",
    type: "website",
    locale: "en_US",
    siteName: "ASEAN Youth, Law & Regional Futures",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-bg font-[family-name:var(--font-body)] text-ink antialiased">
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
