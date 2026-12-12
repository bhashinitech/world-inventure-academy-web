import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Chat with World Inventure Academy on WhatsApp";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Chat with us on WhatsApp", "Monday to Saturday, 9:00 am to 7:00 pm");
}
