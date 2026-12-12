import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "About Bhashini, founder of World Inventure Academy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Meet Bhashini", "16+ years in early childhood education");
}
