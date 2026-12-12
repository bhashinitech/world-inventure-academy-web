"use client";

import { usePathname } from "next/navigation";
import { defaultWaMessage, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppLink";

/**
 * Thumb-reach WhatsApp button on phones. Hidden on the contact page, where
 * the message builder's own button is the action and this one would cover it.
 */
export function FloatingChat() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <a
      href={waLink(defaultWaMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Us on WhatsApp"
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 flex size-14 items-center justify-center rounded-full bg-leaf text-white shadow-[0_10px_24px_-8px_rgba(20,102,51,0.7)] active:scale-95 md:hidden"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
