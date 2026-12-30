import type { Metadata } from "next";

export const SITE_NAME = "The Chinelo Mbadugha Foundation";
export const SITE_URL = "https://www.thechinelombadughafoundation.com";
export const SLOGAN = "Informed Lives. Healthier Communities.";
export const CENTRAL_MESSAGE = "Educate. Prevent. Connect People to Care.";
export const CONTACT_EMAIL = "hello@thechinelombadughafoundation.com";

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Programmes", href: "/programmes" },
  { name: "Our Impact", href: "/impact" },
  { name: "Resources", href: "/resources" },
  { name: "Get Involved", href: "/get-involved" },
];

/** Shorter labels keep the desktop header airy. */
export const headerLinks = [
  { name: "About", href: "/about" },
  { name: "Programmes", href: "/programmes" },
  { name: "Impact", href: "/impact" },
  { name: "Resources", href: "/resources" },
  { name: "Get Involved", href: "/get-involved" },
  { name: "Contact", href: "/contact" },
];

/**
 * The homepage video. While this is null, the logo fills the space.
 * Any shape works: the poster fills the circle and the video opens at full size.
 * Example: { src: "https://.../film.mp4", poster: "/images/film-poster.jpg", title: "Our story" }
 */
export const heroVideo: { src: string; poster: string; title: string } | null = null;

/** Add official accounts here once confirmed. The footer shows them automatically. */
export const socialLinks: { name: string; href: string }[] = [];

/** Metadata for one page, with its own canonical URL. */
export function pageMeta(
  title: string,
  description: string,
  path: string,
  options: { index?: boolean } = {}
): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${SITE_NAME}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_NG",
      type: "website",
    },
    twitter: { card: "summary", title: fullTitle, description },
    robots: { index: options.index ?? true, follow: true },
  };
}
