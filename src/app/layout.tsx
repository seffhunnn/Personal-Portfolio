import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { PageTransitionProvider } from "@/components/layout/PageTransitionProvider";
import { ImageProtection } from "@/components/ui/ImageProtection";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/metadata";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const CRITICAL_PAINT_CSS = `
html,body{background-color:#f5f1e8;color:#101a38;margin:0}
.site-header,.hero-navy-band{background-color:#101a38;color:#f5f1e8}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: CRITICAL_PAINT_CSS }} />
      </head>
      <body className="min-h-screen bg-ivory text-ink font-sans antialiased flex flex-col">
        <ImageProtection />
        <SmoothScroll>
          <Header />
          <PageTransitionProvider>{children}</PageTransitionProvider>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
