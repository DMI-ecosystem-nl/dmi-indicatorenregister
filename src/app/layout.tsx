import type { Metadata } from "next";
import Script from "next/script";
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Sans_Condensed } from "next/font/google";
import { VersionBanner } from "@/components/version-banner";
import { MotionProvider } from "@/components/motion-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteSidebar } from "@/components/site-sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const plex = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const plexCondensed = IBM_Plex_Sans_Condensed({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "DMI Indicatorenregister",
    template: "%s · DMI Indicatorenregister",
  },
  description:
    "Het DMI indicatorenregister voor slimme duurzame verstedelijking en mobiliteitsvernieuwing: van Blauwdruk G40-acties via monitoringsvragen naar bestaande indicatoren.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      className={`${plex.variable} ${plexCondensed.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white">
        <MotionProvider>
          <TooltipProvider delay={150}>
            <div className="lg:flex">
              <SiteSidebar />
              <div className="flex min-h-screen min-w-0 flex-1 flex-col">
                <VersionBanner />
                <main className="flex-1">{children}</main>
                <SiteFooter />
              </div>
            </div>
          </TooltipProvider>
        </MotionProvider>
        {/* Simple Analytics: privacy-first, no cookies. Visits count under the page's hostname, as added in the dashboard. */}
        <Script src="https://scripts.simpleanalyticscdn.com/latest.js" strategy="afterInteractive" />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://queue.simpleanalyticscdn.com/noscript.gif" alt="" referrerPolicy="no-referrer-when-downgrade" />
        </noscript>
      </body>
    </html>
  );
}
