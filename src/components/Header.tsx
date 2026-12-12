"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsAppLink } from "./WhatsAppLink";

const links = [
  { href: "/programmes", label: "Programmes" },
  { href: "/about", label: "About Bhashini" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper">
      <div className="shell flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex min-w-0 items-center gap-3"
        >
          <Image
            src="/images/logo.webp"
            alt=""
            width={44}
            height={44}
            priority
            className="size-10 shrink-0 rounded-full md:size-11"
          />
          <span className="truncate font-display text-[1.05rem] leading-tight font-medium md:text-lg">
            World Inventure Academy
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`py-2 text-[0.98rem] font-bold decoration-rule-red decoration-2 underline-offset-8 hover:underline ${active ? "underline" : ""}`}
              >
                {l.label}
              </Link>
            );
          })}
          <WhatsAppLink className="btn btn-wa !min-h-11 !px-5 !py-2" />
        </nav>

        <button
          type="button"
          className="-mr-2 flex min-h-11 items-center px-2 text-[0.98rem] font-bold md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-paper md:hidden"
      >
        <nav aria-label="Mobile" className="shell flex h-full flex-col pt-6 pb-10">
          <ul>
            {[{ href: "/", label: "Home" }, ...links].map((l) => (
              <li key={l.href} className="border-b border-rule-blue">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-5 font-display text-3xl"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10">
            <p className="mb-4 text-ink-soft">
              Monday to Saturday, 9:00 am to 7:00 pm
            </p>
            <WhatsAppLink className="btn btn-wa w-full" />
          </div>
        </nav>
      </div>
    </header>
  );
}
