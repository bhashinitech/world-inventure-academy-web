import Image from "next/image";
import Link from "next/link";
import type { Programme } from "@/lib/programmes";

/**
 * The programme index. Every programme shows its photograph at all sizes:
 * compact rows on phones, a four-across grid of prints on larger screens.
 */
export function ProgrammeList({ programmes }: { programmes: Programme[] }) {
  return (
    <ul className="border-t border-rule-blue sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 sm:border-t-0 lg:grid-cols-4">
      {programmes.map((p) => (
        <li key={p.slug} className="border-b border-rule-blue sm:border-b-0">
          <Link
            href={`/programmes/${p.slug}`}
            className="group grid grid-cols-[5.5rem_1fr] items-center gap-x-4 py-4 sm:block sm:py-0"
          >
            <span className="relative block aspect-square overflow-hidden sm:aspect-[4/3]">
              <Image
                src={p.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 5.5rem"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </span>
            <span className="block sm:mt-4">
              <span className="block font-display text-[1.3rem] leading-snug decoration-rule-red decoration-2 underline-offset-[0.2em] group-hover:underline sm:text-[1.45rem]">
                {p.title}
              </span>
              <span className="mt-1 block text-[0.95rem] text-ink-soft">
                {p.summary}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
