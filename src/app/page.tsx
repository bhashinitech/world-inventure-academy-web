import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { Hero } from "@/components/Hero";
import { faqJsonLd, JsonLd } from "@/components/JsonLd";
import { ProgrammeList } from "@/components/ProgrammeList";
import { HighlightStatement } from "@/components/HighlightStatement";
import { MilestoneThread, ParallaxFrame } from "@/components/ScrollPieces";
import { aboutParagraphs, approach, audiences } from "@/lib/content";
import { getProgramme, programmes } from "@/lib/programmes";
import { pageMeta } from "@/lib/seo";
import { faqs, site } from "@/lib/site";

export const metadata = pageMeta({
  path: "/",
  shareTitle: "World Inventure Academy | Patient teaching with Bhashini",
  description: site.metaDescription,
  shareDescription:
    "Home schooling support, Kannada, handwriting and spoken English for children. Teaching diplomas, counselling and curriculum design for educators. Chat with us on WhatsApp.",
});

export default function Home() {
  return (
    <>
      <Hero />

      <section className="shell pb-20 md:pb-28" aria-labelledby="programmes-heading">
        <div className="mb-8 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 id="programmes-heading" className="text-[clamp(2rem,6vw,3.25rem)] leading-[1.08]">
            What you can learn here
          </h2>
          <p className="max-w-[38ch] text-ink-soft">
            Four programmes for learners and four for the people who teach
            them. Choose one to read more.
          </p>
        </div>
        <ProgrammeList programmes={programmes} />
      </section>

      <HighlightStatement text={site.tagline} />

      <section className="shell py-20 md:py-28" aria-labelledby="approach-heading">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 id="approach-heading" className="text-[clamp(2rem,6vw,3.25rem)] leading-[1.08]">
                How Bhashini teaches
              </h2>
              <p className="mt-5 max-w-[44ch] text-lg text-ink-soft">
                Sixteen years of classrooms, living rooms and teacher-training
                halls have left her with three habits she does not give up.
              </p>
              <ParallaxFrame className="mt-10 hidden aspect-[4/3] lg:block">
                <Image
                  src="/images/classroom-class.webp"
                  alt="A teacher sitting with young children at a classroom table"
                  fill
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  className="object-cover"
                />
              </ParallaxFrame>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-4">
            <MilestoneThread items={approach} />
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper" aria-labelledby="audience-heading">
        <div className="shell py-20 md:py-28">
          <h2 id="audience-heading" className="max-w-[16ch] text-[clamp(2rem,6vw,3.25rem)] leading-[1.08]">
            Who comes to the academy
          </h2>
          <dl className="mt-10 md:mt-16">
            {audiences.map((a) => (
              <div
                key={a.name}
                className="grid gap-x-10 gap-y-3 border-t border-paper/20 py-7 md:grid-cols-12 md:py-9"
              >
                <dt className="font-display text-[1.75rem] leading-tight text-butter md:col-span-4 md:text-4xl">
                  {a.name}
                </dt>
                <dd className="md:col-span-8">
                  <p className="max-w-[56ch] text-lg text-paper/90">{a.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                    {a.links.map((slug) => {
                      const p = getProgramme(slug)!;
                      return (
                        <li key={slug}>
                          <Link
                            href={`/programmes/${slug}`}
                            className="inline-flex min-h-11 items-center underline decoration-paper/40 decoration-2 underline-offset-4 hover:decoration-butter"
                          >
                            {p.shortTitle}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell py-20 md:py-28" aria-labelledby="founder-heading">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
          <ParallaxFrame className="aspect-[4/5] md:col-span-5">
            <Image
              src="/images/bhashini.webp"
              alt="Bhashini, founder of World Inventure Academy"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[50%_20%]"
            />
          </ParallaxFrame>
          <div className="md:col-span-7">
            <h2 id="founder-heading" className="text-[clamp(2rem,6vw,3.25rem)] leading-[1.08]">
              Meet Bhashini
            </h2>
            <p className="mt-5 max-w-[54ch] text-lg">{aboutParagraphs[0]}</p>
            <p className="mt-4 max-w-[54ch] text-ink-soft">{aboutParagraphs[1]}</p>
            <Link href="/about" className="btn btn-ghost mt-8">
              Read her story
            </Link>
          </div>
        </div>
      </section>

      <section className="shell pb-20 md:pb-28" aria-labelledby="faq-heading">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 id="faq-heading" className="text-[clamp(2rem,6vw,3.25rem)] leading-[1.08] md:col-span-4">
            Before you message
          </h2>
          <div className="md:col-span-8">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-rule-blue first:border-t">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-xl md:text-2xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="relative size-4 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-0.5 before:w-full before:-translate-y-1/2 before:bg-ink after:absolute after:top-0 after:left-1/2 after:h-full after:w-0.5 after:-translate-x-1/2 after:bg-ink after:transition-transform after:duration-200 group-open:after:rotate-90"
                  />
                </summary>
                <p className="max-w-[60ch] pb-6 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
      <JsonLd data={faqJsonLd()} />
    </>
  );
}
