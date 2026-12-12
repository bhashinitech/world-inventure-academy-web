import Image from "next/image";
import Link from "next/link";
import { programmes } from "@/lib/programmes";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="shell grid gap-12 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo.webp"
              alt="World Inventure Academy emblem"
              width={72}
              height={72}
              className="size-16 rounded-full"
            />
            <p className="font-display text-2xl leading-tight">
              World Inventure
              <br />
              Academy
            </p>
          </div>
          <p className="mt-6 max-w-sm text-paper/80">{site.tagline}</p>
        </div>

        <nav aria-label="Programmes" className="md:col-span-4">
          <h2 className="font-sans text-base font-bold text-butter">
            Programmes
          </h2>
          <ul className="mt-4 space-y-0">
            {programmes.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/programmes/${p.slug}`}
                  className="inline-flex min-h-11 items-center text-paper/85 hover:text-paper hover:underline"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="font-sans text-base font-bold text-butter">Reach us</h2>
          <ul className="mt-4 space-y-0 text-paper/85">
            <li>
              <a
                href={`tel:${site.phoneE164}`}
                className="inline-flex min-h-11 items-center hover:underline"
              >
                {site.phoneDisplay}
              </a>
            </li>
            <li className="py-2.5">
              {site.hours.days}
              <br />
              {site.hours.time}
            </li>
            <li>
              <Link href="/about" className="inline-flex min-h-11 items-center hover:underline">
                About Bhashini
              </Link>
            </li>
            <li>
              <Link href="/contact" className="inline-flex min-h-11 items-center hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/15">
        <p className="shell py-6 pb-24 text-sm text-paper/60 md:pb-6">
          © World Inventure Academy. {site.motto}.
        </p>
      </div>
    </footer>
  );
}
