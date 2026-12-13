import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Pixelify_Sans } from "next/font/google";
import { SiteNavigation } from "@/components/site-navigation";
import { profile } from "@/data/profile";
import { SITE_URL, SOCIAL_IMAGE } from "@/lib/seo";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  weight: "variable",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

const pixelifySans = Pixelify_Sans({
  variable: "--font-pixelify-sans",
  weight: "variable",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: {
    default: "SWAPNIL.EXE — Swapnil Mukherjee",
    template: "%s | Swapnil Mukherjee",
  },
  description: profile.shortIntroduction,
  openGraph: {
    title: "SWAPNIL.EXE — Swapnil Mukherjee",
    description: profile.shortIntroduction,
    url: "/",
    siteName: "SWAPNIL.EXE",
    locale: "en_US",
    type: "website",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "SWAPNIL.EXE — Swapnil Mukherjee",
    description: profile.shortIntroduction,
    images: [SOCIAL_IMAGE.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} ${pixelifySans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteNavigation />
        {children}
      </body>
    </html>
  );
}
