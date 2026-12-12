import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/ClosingCta";
import { JsonLd, programmeJsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { ParallaxFrame } from "@/components/ScrollPieces";
import { WhatsAppIcon } from "@/components/WhatsAppLink";
import { startSteps } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { getProgramme, programmes } from "@/lib/programmes";
import { waLink } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) return {};
  return pageMeta({
    path: `/programmes/${p.slug}`,
    title: p.title,
    shareTitle: `${p.title} | World Inventure Academy`,
    description: p.metaDescription,
    shareDescription: p.share,
  });
}

export default async function ProgrammePage({ params }: Params) {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) notFound();

  const others = programmes.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <PageHeader title={p.title} lede={p.summary} />

      <section className="shell grid gap-10 py-14 md:grid-cols-12 md:gap-16 md:py-20">
        <ParallaxFrame className="aspect-[4/3] md:col-span-6 md:aspect-[5/6]">
          <Image
            src={p.image}
            alt={p.imageAlt}
            fill
            priority
            sizes="(min-width: 768px) 46vw, 100vw"
            className="object-cover"
          />
        </ParallaxFrame>

        <div className="md:col-span-6 md:pt-4">
          <p className="max-w-[52ch] text-xl leading-relaxed">{p.intro}</p>

          <h2 className="mt-12 text-3xl">What it covers</h2>
          <ul className="mt-5 border-t border-rule-blue">
            {p.covers.map((c) => (
              <li key={c} className="border-b border-rule-blue py-4">
                {c}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-3xl">Who it is for</h2>
          <p className="mt-4 text-lg">{p.audience
              .map((a, i) => (i === 0 ? a : a.toLowerCase()))
              .join(", ")}</p>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-6">
            <h2 className="text-[clamp(1.9rem,5vw,2.75rem)] leading-tight">
              How to start
            </h2>
            <ol className="mt-8 space-y-7">
              {startSteps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
                  <span className="font-hand text-4xl leading-none text-butter">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-display text-xl">{s.title}</span>
                    <span className="mt-1 block max-w-[44ch] text-paper/80">
                      {s.body}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <h2 className="text-[clamp(1.9rem,5vw,2.75rem)] leading-tight">
              Ask in one tap
            </h2>
            <p className="mt-4 text-paper/80">
              Each question opens WhatsApp with the message written for you.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                { label: "Tell me about this programme", message: p.message },
                ...p.questions,
              ].map((q) => (
                <li key={q.label}>
                  <a
                    href={waLink(q.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-14 items-center gap-3 rounded-2xl rounded-bl-sm bg-paper px-4 py-3 text-ink transition-colors hover:bg-butter active:scale-[0.99]"
                  >
                    <WhatsAppIcon className="size-5 shrink-0 text-leaf" />
                    <span>{q.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell py-16 md:py-24">
        <h2 className="text-[clamp(1.75rem,5vw,2.5rem)]">Other programmes</h2>
        <ul className="mt-6 border-t border-rule-blue">
          {others.map((o) => (
            <li key={o.slug} className="border-b border-rule-blue">
              <Link
                href={`/programmes/${o.slug}`}
                className="group flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:justify-between md:gap-8"
              >
                <span className="font-display text-2xl decoration-rule-red decoration-2 underline-offset-[0.2em] group-hover:underline">
                  {o.title}
                </span>
                <span className="text-ink-soft md:text-right">{o.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/programmes" className="btn btn-ghost mt-8">
          See all programmes
        </Link>
      </section>

      <ClosingCta message={p.message} />
      <JsonLd data={programmeJsonLd(p)} />
    </>
  );
}
