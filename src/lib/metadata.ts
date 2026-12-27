import type { Metadata } from "next";

export const SITE_TITLE = "Mohd Saif Ansari";

export const SITE_DESCRIPTION =
  "Software Developer & Open-Source Contributor who always looks for better ways of finding solutions.";

export function createPageMetadata(
  title: string,
  description: string
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description: SITE_DESCRIPTION,
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description: SITE_DESCRIPTION,
    },
  };
}
