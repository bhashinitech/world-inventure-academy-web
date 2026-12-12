import type { Metadata } from "next";
import Image from "next/image";
import { ClosingCta } from "@/components/ClosingCta";
import { PageHeader } from "@/components/PageHeader";
import { MilestoneThread, ParallaxFrame } from "@/components/ScrollPieces";
import { aboutParagraphs, approach } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/about",
  title: "About Bhashini",
  shareTitle: "Meet Bhashini, founder of World Inventure Academy",
  description:
    "Bhashini is the founder and educational director of World Inventure Academy, with 16+ years in early childhood education and teacher training.",
  shareDescription:
    "16+ years in early childhood education and teacher training. Patience first, every child at their own pace.",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Bhashini"
        lede={`${site.founder.role} of World Inventure Academy. ${site.tagline}`}
      />

      <section id="bhashini" className="shell grid gap-10 py-14 md:grid-cols-12 md:gap-16 md:py-20">
        <ParallaxFrame className="aspect-[4/5] md:col-span-5">
          <Image
            src="/images/bhashini.webp"
            alt="Bhashini, founder of World Inventure Academy"
            fill
            priority
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover object-[50%_20%]"
          />
        </ParallaxFrame>
        <div className="md:col-span-7 md:pt-2">
          <p className="max-w-[50ch] font-display text-[1.6rem] leading-snug md:text-[2rem]">
            {aboutParagraphs[0]}
          </p>
          {aboutParagraphs.slice(1).map((p) => (
            <p key={p} className="mt-6 max-w-[58ch] text-lg text-ink-soft">
              {p}
            </p>
          ))}

          <dl className="mt-12 border-t border-rule-blue">
            <div className="grid gap-1 border-b border-rule-blue py-5 sm:grid-cols-3">
              <dt className="font-bold">Role</dt>
              <dd className="sm:col-span-2">{site.founder.role}</dd>
            </div>
            <div className="grid gap-1 border-b border-rule-blue py-5 sm:grid-cols-3">
              <dt className="font-bold">Experience</dt>
              <dd className="sm:col-span-2">
                {site.founder.experience} in early childhood education and
                teacher training
              </dd>
            </div>
            <div className="grid gap-1 border-b border-rule-blue py-5 sm:grid-cols-3">
              <dt className="font-bold">Specialisation</dt>
              <dd className="sm:col-span-2">
                {site.founder.specialisation.join(", ")}
              </dd>
            </div>
            <div className="grid gap-1 border-b border-rule-blue py-5 sm:grid-cols-3">
              <dt className="font-bold">Works with</dt>
              <dd className="sm:col-span-2">{site.audiences.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="shell grid gap-12 pb-20 md:grid-cols-12 md:pb-28">
        <h2 className="text-[clamp(2rem,6vw,3.25rem)] leading-[1.08] md:col-span-5">
          Her approach
        </h2>
        <div className="md:col-span-6 md:col-start-7">
          <MilestoneThread items={approach} />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
