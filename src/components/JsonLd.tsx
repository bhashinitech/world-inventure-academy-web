import type { Programme } from "@/lib/programmes";
import { programmes } from "@/lib/programmes";
import { faqs, SITE_URL, site } from "@/lib/site";

/** Structured data for search engines and AI assistants. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const orgId = `${SITE_URL}/#organization`;
const founderId = `${SITE_URL}/about#bhashini`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": orgId,
        name: site.name,
        slogan: site.motto,
        description: site.description,
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo.webp`,
        image: `${SITE_URL}/images/logo.webp`,
        telephone: site.phoneE164,
        founder: { "@id": founderId },
        knowsLanguage: ["en", "kn"],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "admissions",
          telephone: site.phoneE164,
          url: `https://wa.me/${site.whatsappNumber}`,
          availableLanguage: ["English", "Kannada"],
          hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: site.hours.opens,
            closes: site.hours.closes,
          },
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Programmes",
          itemListElement: programmes.map((p) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Course",
              name: p.title,
              description: p.summary,
              url: `${SITE_URL}/programmes/${p.slug}`,
            },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": founderId,
        name: site.founder.name,
        jobTitle: site.founder.role,
        worksFor: { "@id": orgId },
        knowsAbout: site.founder.specialisation,
        image: `${SITE_URL}/images/bhashini.webp`,
        url: `${SITE_URL}/about`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: site.name,
        url: SITE_URL,
        publisher: { "@id": orgId },
        inLanguage: "en-IN",
      },
    ],
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function programmeJsonLd(p: Programme) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: p.title,
        description: p.intro,
        url: `${SITE_URL}/programmes/${p.slug}`,
        image: `${SITE_URL}${p.image}`,
        provider: { "@id": orgId },
        audience: p.audience.map((a) => ({
          "@type": "Audience",
          audienceType: a,
        })),
        teaches: p.covers,
        inLanguage: p.slug === "kannada-tuition" ? ["kn", "en"] : "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Programmes",
            item: `${SITE_URL}/programmes`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: p.title,
            item: `${SITE_URL}/programmes/${p.slug}`,
          },
        ],
      },
    ],
  };
}
