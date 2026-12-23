import type { Metadata } from "next";

export const SITE_NAME = "ICON MUSIC";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://iconmusic.ru";
export const SITE_DESCRIPTION =
  "ICON Music — студия звукозаписи, музыкальный лейбл и дистрибуция во Владивостоке";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
}

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "ru_RU",
      type: "website",
    },
  };
}
