import type { Metadata } from "next";
import { faqJsonLd, JsonLd } from "@/components/JsonLd";
import { MessageBuilder } from "@/components/MessageBuilder";
import { PageHeader } from "@/components/PageHeader";
import { programmes } from "@/lib/programmes";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  path: "/contact",
  title: "Contact",
  shareTitle: "Chat with World Inventure Academy on WhatsApp",
  description:
    "Message Bhashini on WhatsApp at +91 91488 11271. Monday to Saturday, 9:00 am to 7:00 pm.",
  shareDescription:
    "Bhashini answers every enquiry herself. Monday to Saturday, 9:00 am to 7:00 pm. +91 91488 11271.",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Say hello on WhatsApp"
        lede="Bhashini answers every enquiry herself. Build your message below, or just tap the button and type."
      />

      <section className="shell py-14 md:py-20" aria-labelledby="builder-heading">
        <h2 id="builder-heading" className="mb-10 text-[clamp(1.9rem,5vw,2.75rem)]">
          Write your message in three taps
        </h2>
        <MessageBuilder
          programmes={programmes.map(({ slug, shortTitle, title }) => ({
            slug,
            shortTitle,
            title,
          }))}
        />
      </section>

      <section className="bg-butter">
        <dl className="shell grid gap-10 py-16 sm:grid-cols-3 md:py-20">
          <div>
            <dt className="font-bold">WhatsApp and phone</dt>
            <dd className="mt-2 font-display text-2xl md:text-3xl">
              <a href={`tel:${site.phoneE164}`} className="inline-flex min-h-11 items-center hover:underline">
                {site.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-bold">Days</dt>
            <dd className="mt-2 font-display text-2xl md:text-3xl">
              {site.hours.days}
            </dd>
          </div>
          <div>
            <dt className="font-bold">Hours</dt>
            <dd className="mt-2 font-display text-2xl md:text-3xl">
              {site.hours.time}
            </dd>
          </div>
        </dl>
      </section>

      <JsonLd data={faqJsonLd()} />
    </>
  );
}
