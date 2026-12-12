/**
 * Single source of truth for the academy's facts.
 * Everything here comes from Bhashini's own profile. Do not add numbers,
 * reviews or claims that she has not supplied.
 */

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const site = {
  name: "World Inventure Academy",
  motto: "Empowering the future leaders",
  tagline: "Nurturing growth, empowering educators, inspiring young minds.",
  description:
    "World Inventure Academy is Bhashini's teaching practice for children, parents and teachers: home schooling support, Kannada tuition, handwriting improvement, spoken English, school counselling, preschool curriculum design and early childhood teacher-training diplomas.",
  metaDescription:
    "Home schooling support, Kannada, handwriting and spoken English for children, plus teaching diplomas, counselling and curriculum design. Chat on WhatsApp.",
  founder: {
    name: "Bhashini",
    role: "Founder and Educational Director",
    experience: "16+ years",
    specialisation: [
      "Early childhood education",
      "Language development",
      "Home schooling support",
    ],
  },
  phoneDisplay: "+91 91488 11271",
  phoneE164: "+919148811271",
  whatsappNumber: "919148811271",
  hours: {
    days: "Monday to Saturday",
    time: "9:00 am to 7:00 pm",
    opens: "09:00",
    closes: "19:00",
  },
  audiences: ["Children", "Young parents", "Home schoolers", "Educators"],
} as const;

/** Build a click-to-chat WhatsApp link with a prefilled message. */
export function waLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWaMessage =
  "Hello Bhashini ma'am, I found World Inventure Academy's website and would like to know more about your classes.";

export const faqs = [
  {
    q: "Who are the classes for?",
    a: "Children, young parents, home-schooling families and educators. Each programme page says who it suits best.",
  },
  {
    q: "How do I enrol or ask a question?",
    a: "Send Bhashini a WhatsApp message on +91 91488 11271. Every button on this site opens WhatsApp with a message already written, so you only need to press send.",
  },
  {
    q: "When can I reach the academy?",
    a: "Monday to Saturday, 9:00 am to 7:00 pm.",
  },
  {
    q: "What does the academy teach?",
    a: "Home schooling support, Kannada tuition, handwriting improvement, spoken English, a national Diploma in Early Childhood Education, an International Diploma in Pre-school Education, school counselling and curriculum design for preschools.",
  },
  {
    q: "What is PSED?",
    a: "Physical, social and emotional development. In school counselling, Bhashini tracks these alongside academic progress and guides children, parents and teachers towards them.",
  },
] as const;
