import type { Metadata } from "next";
import { Suspense } from "react";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { PageTransitionProvider } from "@/components/layout/PageTransitionProvider";
import { ImageProtection } from "@/components/ui/ImageProtection";
import { siteConfig } from "@/data/site";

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
    default: `${siteConfig.name} — Developer & CSE Student`,
    template: `%s — ${siteConfig.name}`,
  },
  description:
    "Personal developer portfolio of Mohd Saif Ansari. Building web applications, exploring AI/ML, and contributing to open source.",
};

// Runs synchronously before first paint to prevent theme flash
const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var theme = (stored === 'dark' || stored === 'light')
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-ivory text-ink font-sans antialiased flex flex-col">
        <ImageProtection />
        <Suspense fallback={null}>
          <SmoothScroll>
            <Header />
            <PageTransitionProvider>{children}</PageTransitionProvider>
            <Footer />
          </SmoothScroll>
        </Suspense>
      </body>
    </html>
  );
}
