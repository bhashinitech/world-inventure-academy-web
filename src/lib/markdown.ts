import { aboutParagraphs, approach, audiences, startSteps } from "./content";
import { getProgramme, programmes, type Programme } from "./programmes";
import { defaultWaMessage, faqs, SITE_URL, site, waLink } from "./site";

/**
 * Markdown equivalents of every page. Served at `<page>.md`, and at the page's
 * own URL when a client sends `Accept: text/markdown` (see src/proxy.ts).
 */

const url = (path: string) => `${SITE_URL}${path}`;

const contactBlock = () =>
  [
    "## Contact",
    "",
    `- WhatsApp: [Chat with Bhashini](${waLink(defaultWaMessage)})`,
    `- Phone: ${site.phoneDisplay}`,
    `- Hours: ${site.hours.days}, ${site.hours.time} (India Standard Time)`,
    "- Enquiries and enrolment happen over WhatsApp. There is no online payment or booking form.",
  ].join("\n");

const programmeLine = (p: Programme) =>
  `- [${p.title}](${url(`/programmes/${p.slug}.md`)}): ${p.summary} For ${p.audience.join(", ").toLowerCase()}.`;

export function homeMarkdown(): string {
  return [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.tagline} Founded and led by ${site.founder.name}, ${site.founder.role}, with ${site.founder.experience} of experience in early childhood education and teacher training.`,
    "",
    "## Programmes",
    "",
    ...programmes.map(programmeLine),
    "",
    "## How Bhashini teaches",
    "",
    ...approach.map((a) => `- **${a.title}.** ${a.body}`),
    "",
    "## Who it is for",
    "",
    ...audiences.map((a) => `- **${a.name}.** ${a.body}`),
    "",
    "## Questions",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    contactBlock(),
    "",
    "## More",
    "",
    `- [All programmes](${url("/programmes.md")})`,
    `- [About Bhashini](${url("/about.md")})`,
    `- [Contact](${url("/contact.md")})`,
    "",
  ].join("\n");
}

export function programmesMarkdown(): string {
  return [
    `# Programmes at ${site.name}`,
    "",
    "Eight programmes for children, young parents, home-schooling families and educators. Fees, timings and batch details are shared by Bhashini over WhatsApp.",
    "",
    ...programmes.map(programmeLine),
    "",
    contactBlock(),
    "",
  ].join("\n");
}

export function programmeMarkdown(p: Programme): string {
  return [
    `# ${p.title}`,
    "",
    `> ${p.summary}`,
    "",
    p.intro,
    "",
    "## What it covers",
    "",
    ...p.covers.map((c) => `- ${c}`),
    "",
    "## Who it is for",
    "",
    p.audience.join(", "),
    "",
    "## How to start",
    "",
    ...startSteps.map((s, i) => `${i + 1}. **${s.title}.** ${s.body}`),
    "",
    "## Ask about this programme",
    "",
    `- [Enquire on WhatsApp](${waLink(p.message)})`,
    ...p.questions.map((q) => `- [${q.label}](${waLink(q.message)})`),
    "",
    `Taught by ${site.founder.name}, ${site.founder.role} of ${site.name}. ${site.hours.days}, ${site.hours.time}. Phone ${site.phoneDisplay}.`,
    "",
    `Page: ${url(`/programmes/${p.slug}`)}`,
    "",
  ].join("\n");
}

export function aboutMarkdown(): string {
  return [
    `# About ${site.founder.name}`,
    "",
    `${site.founder.role}, ${site.name}. ${site.founder.experience} of training experience.`,
    "",
    ...aboutParagraphs.flatMap((p) => [p, ""]),
    "## Specialisation",
    "",
    ...site.founder.specialisation.map((s) => `- ${s}`),
    "",
    "## Approach",
    "",
    ...approach.map((a) => `- **${a.title}.** ${a.body}`),
    "",
    "## Who she works with",
    "",
    site.audiences.join(", "),
    "",
    contactBlock(),
    "",
  ].join("\n");
}

export function contactMarkdown(): string {
  return [
    `# Contact ${site.name}`,
    "",
    "The quickest way to reach Bhashini is WhatsApp. Each link below opens WhatsApp with a message already written.",
    "",
    `- [General enquiry](${waLink(defaultWaMessage)})`,
    ...programmes.map((p) => `- [Ask about ${p.title}](${waLink(p.message)})`),
    "",
    contactBlock(),
    "",
  ].join("\n");
}

/** Resolve a site path ("/", "/about", "/programmes/x") to its Markdown. */
export function markdownForPath(path: string): string | null {
  const clean = path.replace(/\/+$/, "") || "/";
  if (clean === "/" || clean === "/index") return homeMarkdown();
  if (clean === "/programmes") return programmesMarkdown();
  if (clean === "/about") return aboutMarkdown();
  if (clean === "/contact") return contactMarkdown();
  const match = clean.match(/^\/programmes\/([a-z0-9-]+)$/);
  if (match) {
    const p = getProgramme(match[1]);
    return p ? programmeMarkdown(p) : null;
  }
  return null;
}

export function llmsTxt(): string {
  return [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Founded and led by ${site.founder.name} (${site.founder.role}, ${site.founder.experience} of experience). Enquiries and enrolment happen over WhatsApp on ${site.phoneDisplay}, ${site.hours.days}, ${site.hours.time} India Standard Time. The site has no backend, login or payment.`,
    "",
    "Every page has a Markdown version: add `.md` to its URL, or request the page with `Accept: text/markdown`.",
    "",
    "## Pages",
    "",
    `- [Home](${url("/index.md")}): overview, teaching approach, audiences and common questions`,
    `- [Programmes](${url("/programmes.md")}): all eight programmes`,
    `- [About Bhashini](${url("/about.md")}): the founder's background and approach`,
    `- [Contact](${url("/contact.md")}): WhatsApp links, phone and hours`,
    "",
    "## Programmes",
    "",
    ...programmes.map(programmeLine),
    "",
    "## Optional",
    "",
    `- [Full content in one file](${url("/llms-full.txt")})`,
    `- [Sitemap](${url("/sitemap.xml")})`,
    "",
  ].join("\n");
}

export function llmsFullTxt(): string {
  return [
    homeMarkdown(),
    "---\n",
    aboutMarkdown(),
    "---\n",
    ...programmes.flatMap((p) => [programmeMarkdown(p), "---\n"]),
    contactMarkdown(),
  ].join("\n");
}
