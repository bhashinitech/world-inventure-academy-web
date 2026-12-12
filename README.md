# World Inventure Academy

Website for Bhashini's academy. Next.js (App Router), TypeScript, Tailwind CSS v4, GSAP and Lenis. No backend: every call to action opens WhatsApp with a prefilled message.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel

1. Push this folder to the GitHub repository.
2. Import the repository in Vercel. No settings need changing.
3. Once you have a custom domain, add an environment variable `NEXT_PUBLIC_SITE_URL` (for example `https://www.example.com`) and redeploy. Without it, the site uses the Vercel production URL for the sitemap, `llms.txt` and structured data.

## Where things live

| What | File |
| --- | --- |
| Phone number, hours, FAQs | `src/lib/site.ts` |
| Programmes, their text and WhatsApp messages | `src/lib/programmes.ts` |
| Approach, audiences, about text | `src/lib/content.ts` |
| Photos (WebP) | `public/images/` |
| Colours and fonts | `src/app/globals.css`, `src/app/layout.tsx` |

To change the WhatsApp number, edit `whatsappNumber` in `src/lib/site.ts`. To add a programme, add an entry to `src/lib/programmes.ts`; its page, sitemap entry, Markdown version and WhatsApp buttons are generated from it.

## Pages

- `/` home
- `/programmes` and `/programmes/<slug>` (eight programme pages)
- `/about`
- `/contact` (WhatsApp message builder)
- `/services` and `/courses` redirect to `/programmes`

## For search engines and AI agents

- `/sitemap.xml`, `/robots.txt` (AI crawlers allowed)
- `/llms.txt` and `/llms-full.txt`
- Markdown version of every page: add `.md` to the URL (`/about.md`, `/index.md`), or request the page with `Accept: text/markdown`. Handled by `src/proxy.ts` and `src/app/md/`.
- JSON-LD: `EducationalOrganization`, `Person`, `Course`, `FAQPage`, `BreadcrumbList` (`src/components/JsonLd.tsx`)
- WebMCP tools (`list_programmes`, `get_programme`, `get_contact_details`, `compose_whatsapp_enquiry`) registered in `src/components/WebMCP.tsx` for browsers that support `navigator.modelContext`

## Photos

Bhashini's portrait and the emblem are hers. The other photographs are stock images from Unsplash (free licence), standing in until real photos of the academy are available. Replace a file in `public/images/` with one of the same name to swap it.

## Motion

GSAP drives the hero handwriting, the fan of photographs under it, the highlighted statement, the milestone thread and image parallax. Lenis provides smooth scrolling. All of it is switched off when the visitor's device asks for reduced motion.
