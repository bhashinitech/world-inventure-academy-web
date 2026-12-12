import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { getProgramme, programmes } from "@/lib/programmes";

export const alt = "World Inventure Academy programme";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProgramme(slug);
  return ogImage(p?.title ?? "Programmes", p?.summary ?? "World Inventure Academy");
}
