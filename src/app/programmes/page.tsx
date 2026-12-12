import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { programmes } from "@/lib/programmes";

export const metadata: Metadata = pageMeta({
  path: "/programmes",
  title: "Programmes",
  shareTitle: "Eight programmes at World Inventure Academy",
  description:
    "Home schooling support, Kannada tuition, handwriting improvement, spoken English, early childhood teaching diplomas, school counselling and preschool curriculum design.",
  shareDescription:
    "Four for learners: home schooling, Kannada, handwriting, spoken English. Four for educators: two teaching diplomas, school counselling, curriculum design.",
});

const learnerSlugs = [
  "home-schooling",
  "kannada-tuition",
  "handwriting-improvement",
  "spoken-english",
];

export default function ProgrammesPage() {
  const groups = [
    {
      heading: "For learners and families",
      items: programmes.filter((p) => learnerSlugs.includes(p.slug)),
    },
    {
      heading: "For teachers and schools",
      items: programmes.filter((p) => !learnerSlugs.includes(p.slug)),
    },
  ];

  return (
    <>
      <PageHeader
        title="Programmes"
        lede="Eight programmes, all taught or led by Bhashini. Fees, timings and batches are shared over WhatsApp, because they depend on the learner."
      />

      {groups.map((group) => (
        <section key={group.heading} className="shell py-14 md:py-20">
          <h2 className="text-[clamp(1.75rem,5vw,2.5rem)]">{group.heading}</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-10">
            {group.items.map((p) => (
              <li key={p.slug}>
                <Link href={`/programmes/${p.slug}`} className="group block">
                  <span className="relative block aspect-[3/2] overflow-hidden bg-butter">
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      fill
                      sizes="(min-width: 640px) 46vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-4 block font-display text-2xl leading-snug decoration-rule-red decoration-2 underline-offset-[0.2em] group-hover:underline md:text-[1.75rem]">
                    {p.title}
                  </span>
                  <span className="mt-1.5 block max-w-[46ch] text-ink-soft">
                    {p.summary}
                  </span>
                  <span className="mt-2 block text-[0.95rem] text-ink-soft">
                    For {p.audience.join(", ").toLowerCase()}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <ClosingCta
        heading="Not sure which one fits?"
        body="Describe the learner in a sentence or two and Bhashini will suggest where to begin."
        message="Hello Bhashini ma'am, I found World Inventure Academy's website and I am not sure which programme is right. Could you help me choose?"
      />
    </>
  );
}
