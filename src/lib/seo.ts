import type { Metadata } from "next";
import { site } from "./site";

type PageMeta = {
  /** Browser tab title. Omit on the home page to use the site default. */
  title?: string;
  /** Title shown on the share card (WhatsApp, Facebook, LinkedIn, X). */
  shareTitle: string;
  /** Search-result description, around 150 characters. */
  description: string;
  /** Share-card description: shorter and written to be read in a chat. */
  shareDescription: string;
  path: string;
};

/**
 * Metadata for one page. Open Graph does not merge with the layout's values,
 * so every page states the whole block. The share image comes from the
 * `opengraph-image.tsx` file beside each page.
 */
export function pageMeta({
  title,
  shareTitle,
  description,
  shareDescription,
  path,
}: PageMeta): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: path,
      types: { "text/markdown": path === "/" ? "/index.md" : `${path}.md` },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title: shareTitle,
      description: shareDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
    },
  };
}
