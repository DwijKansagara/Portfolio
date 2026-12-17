import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { LiquidCursor } from "@/components/motion/LiquidCursor";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import ReactScanDev from "@/components/dev/ReactScanDev";
import { SITE_PROFILE } from "@/data/profile";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_PROFILE.canonicalUrl),
  title: {
    default: `${SITE_PROFILE.name} | ${SITE_PROFILE.role}`,
    template: `%s | ${SITE_PROFILE.name}`,
  },
  description: SITE_PROFILE.bio,
  openGraph: {
    title: `${SITE_PROFILE.name} | ${SITE_PROFILE.role}`,
    description: SITE_PROFILE.bio,
    url: SITE_PROFILE.canonicalUrl,
    siteName: SITE_PROFILE.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrument.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col antialiased selection:bg-primary selection:text-primary-foreground"
      >
        {process.env.NODE_ENV === "development" ? <ReactScanDev /> : null}
        <Preloader />
        <ThemeProvider>
          <SmoothScroll>
            <div className="grain-overlay" aria-hidden="true" />
            <LiquidCursor />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
