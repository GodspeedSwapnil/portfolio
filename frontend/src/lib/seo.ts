import type { Metadata } from "next";

export const SITE_URL = new URL("https://swapnil.runs-on.dev");

export const SOCIAL_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "SWAPNIL.EXE — Swapnil Mukherjee, Backend Developer / Software Engineer",
} as const;

type PageMetadataOptions = {
  title: string;
  description: string;
  canonicalPath: string;
};

export function createPageMetadata({
  title,
  description,
  canonicalPath,
}: PageMetadataOptions): Metadata {
  const socialTitle = `${title} | Swapnil Mukherjee`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalPath,
      siteName: "SWAPNIL.EXE",
      locale: "en_US",
      type: "website",
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [SOCIAL_IMAGE.url],
    },
  };
}
