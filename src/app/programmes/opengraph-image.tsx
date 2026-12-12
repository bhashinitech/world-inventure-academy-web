import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Programmes at World Inventure Academy";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Eight programmes", "For learners, and for the people who teach them");
}
