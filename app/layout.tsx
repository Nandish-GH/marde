import { SiteShell, PageSurface } from "./site-shell";
import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";

import "./globals.css";
import { Footer } from "../components/v2/footer";
import { site } from "./content";
import { ScrollTop } from "../components/v2/scroll-top";
import { Header } from "../components/v2/header";
import { OpeningReveal } from "../components/v2/opening-reveal";
import { Motion } from "../components/v2/motion";
import { canonicalSiteUrl, socialImage } from "./metadata";
import { AnalyticsConsent } from "./analytics-consent";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const inter = Inter({ preload: false, subsets: ["latin"], variable: "--font-inter", display: "swap" });
const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: false,
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(canonicalSiteUrl),
  title: {
    default: "MARDE | Emergency Response Robotics Before EMS Arrival",
    template: "%s | MARDE",
  },
  description: site.description,
  applicationName: site.name,
  verification: googleSiteVerification ? { google: googleSiteVerification } : undefined,
  openGraph: {
    title: "MARDE | Emergency Response Robotics Before EMS Arrival",
    description: site.description,
    url: canonicalSiteUrl,
    type: "website",
    siteName: site.name,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "MARDE | Emergency Response Robotics Before EMS Arrival",
    description: site.description,
    images: [{ url: socialImage.url, alt: socialImage.alt }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}>
      <body>
        <OpeningReveal />
        <noscript>
          <style>{`[data-js-only]{display:none!important}[data-transcript]{display:grid!important}`}</style>
        </noscript>
        <SiteShell
          chrome={
            <>
              <a className="skip-link" href="#main-content">
                Skip to main content
              </a>
              <Header />

              <Motion />
              <main id="main-content" tabIndex={-1}>
                <PageSurface>{children}</PageSurface>
                <ScrollTop />
              </main>
              <Footer />
              {googleAnalyticsId ? <AnalyticsConsent gaId={googleAnalyticsId} /> : null}
            </>
          }
        >
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
