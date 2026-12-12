export type Programme = {
  slug: string;
  title: string;
  shortTitle: string;
  /** One line, taken from Bhashini's own description. */
  summary: string;
  /** Search-result description. */
  metaDescription: string;
  /** One line for the WhatsApp / social share card. */
  share: string;
  /** A few handwritten words shown on the ruled line of the page header. */
  note: string;
  noteLang?: "kn";
  audience: string[];
  intro: string;
  covers: string[];
  image: string;
  imageAlt: string;
  /** Prefilled WhatsApp message for the main call to action. */
  message: string;
  /** Extra one-tap questions shown on the programme page. */
  questions: { label: string; message: string }[];
};

const hello = "Hello Bhashini ma'am, I found World Inventure Academy's website.";

export const programmes: Programme[] = [
  {
    slug: "home-schooling",
    title: "Home schooling support",
    shortTitle: "Home schooling",
    metaDescription:
      "Home schooling support from Bhashini: a personalised curriculum, milestone tracking and guided foundational learning for children taught at home.",
    share:
      "A personalised curriculum, milestone tracking and guided foundational learning for children taught at home.",
    summary:
      "Personalised curriculum support, milestone tracking and guided foundational learning.",
    note: "at home",
    audience: ["Home schoolers", "Young parents", "Children"],
    intro:
      "Teaching your child at home is easier with someone who has done it for years. Bhashini shapes a curriculum around your child, keeps track of each milestone, and guides the foundational learning that everything later depends on.",
    covers: [
      "A curriculum plan shaped around your child, not a fixed syllabus",
      "Milestone tracking, so you always know what comes next",
      "Guided foundational learning in language and literacy",
      "Support for you as the parent who teaches every day",
    ],
    image: "/images/homeschooling-class.webp",
    imageAlt: "A parent helping a child with schoolwork at a table at home",
    message: `${hello} I would like help with home schooling my child. Could we talk about a curriculum plan and how milestone tracking works?`,
    questions: [
      {
        label: "Can you plan a curriculum for my child's age?",
        message: `${hello} Can you plan a home schooling curriculum for my child? I can share their age and what they are learning now.`,
      },
      {
        label: "How does milestone tracking work?",
        message: `${hello} How does milestone tracking work in your home schooling support?`,
      },
    ],
  },
  {
    slug: "kannada-tuition",
    title: "Kannada tuition",
    shortTitle: "Kannada",
    metaDescription:
      "Kannada tuition with Bhashini for academic fluency and confident spoken Kannada, taught patiently at the learner's own pace.",
    share:
      "Read, write and speak Kannada with confidence. For school marks and for everyday conversation.",
    summary: "Academic fluency and spoken mastery.",
    note: "ಕನ್ನಡ",
    noteLang: "kn",
    audience: ["Children", "Home schoolers"],
    intro:
      "Kannada for school and Kannada for life are two different skills, and these classes build both: reading and writing for academic work, and the confidence to speak it out loud.",
    covers: [
      "Reading and writing Kannada for school work",
      "Spoken Kannada, practised in conversation",
      "Lessons paced to the learner, with patient repetition",
    ],
    image: "/images/kannada-school.webp",
    imageAlt: "A group of smiling school children in uniform, outdoors under trees",
    message: `${hello} I am interested in Kannada tuition. Could you share the class timings and fees?`,
    questions: [
      {
        label: "Is this for school Kannada or spoken Kannada?",
        message: `${hello} Is the Kannada tuition for school syllabus, spoken Kannada, or both?`,
      },
      {
        label: "What are the timings and fees?",
        message: `${hello} What are the timings and fees for Kannada tuition?`,
      },
    ],
  },
  {
    slug: "handwriting-improvement",
    title: "Handwriting improvement",
    shortTitle: "Handwriting",
    metaDescription:
      "Handwriting improvement classes with structured guidance for clear, confident writing, from pencil grip to neat, even letters.",
    share:
      "Structured, patient practice for clear and confident handwriting.",
    summary: "Structured guidance for clear, confident writing.",
    note: "neat & clear",
    audience: ["Children"],
    intro:
      "Clear handwriting is a habit, built one line at a time. These sessions give structured guidance so that writing becomes legible, steady and something the learner is proud to show.",
    covers: [
      "Structured, step-by-step guidance",
      "Regular practice towards a clear, consistent hand",
      "Confidence in written work at school",
    ],
    image: "/images/handwriting-class.webp",
    imageAlt: "A girl writing on paper at a wooden desk beside a pot of pencils",
    message: `${hello} I would like to know more about the handwriting improvement classes. Could you share the timings and fees?`,
    questions: [
      {
        label: "Is my child the right age to start?",
        message: `${hello} I am interested in handwriting improvement for my child. Could you tell me if their age is right to start?`,
      },
      {
        label: "What are the timings and fees?",
        message: `${hello} What are the timings and fees for handwriting improvement?`,
      },
    ],
  },
  {
    slug: "spoken-english",
    title: "Spoken English",
    shortTitle: "Spoken English",
    metaDescription:
      "Spoken English classes with Bhashini for conversational fluency and a wider vocabulary, built through patient, regular practice.",
    share:
      "Conversational fluency and a wider vocabulary, built through patient practice.",
    summary: "Conversational fluency and vocabulary building.",
    note: "let's talk",
    audience: ["Children", "Young parents", "Educators"],
    intro:
      "Speaking English well comes from speaking it often. Classes centre on real conversation and a growing vocabulary, so that learners stop translating in their heads and start talking.",
    covers: [
      "Conversation practice in every class",
      "Vocabulary building, used in sentences straight away",
      "Fluency that grows at the learner's own speed",
    ],
    image: "/images/spoken-english-class.webp",
    imageAlt: "A group of smiling school children raising their hands",
    message: `${hello} I am interested in the Spoken English classes. Could you share the timings and fees?`,
    questions: [
      {
        label: "Is this for children or adults?",
        message: `${hello} Are the Spoken English classes for children, adults, or both?`,
      },
      {
        label: "What are the timings and fees?",
        message: `${hello} What are the timings and fees for Spoken English?`,
      },
    ],
  },
  {
    slug: "diploma-in-early-childhood-education",
    title: "Diploma in Early Childhood Education",
    shortTitle: "ECE diploma (national)",
    metaDescription:
      "National Diploma in Early Childhood Education: comprehensive teacher training for people who want to teach young children.",
    share:
      "A national diploma with comprehensive training for people who want to teach young children.",
    summary: "National diploma. Comprehensive teacher training.",
    note: "for teachers",
    audience: ["Educators"],
    intro:
      "A national diploma for people who teach, or want to teach, young children. The training is comprehensive and comes from someone with more than sixteen years in early childhood classrooms and teacher training.",
    covers: [
      "Comprehensive training in early childhood education",
      "Taught by a trainer with 16+ years of hands-on experience",
      "Practical skills you can use with children straight away",
    ],
    image: "/images/diploma-ece-class.webp",
    imageAlt: "A teacher talking with young children at a classroom table",
    message: `${hello} I am interested in the Diploma in Early Childhood Education (National). Could you share the course details, duration and fees?`,
    questions: [
      {
        label: "Who can apply for the diploma?",
        message: `${hello} Who can apply for the Diploma in Early Childhood Education, and what do I need to start?`,
      },
      {
        label: "What are the duration and fees?",
        message: `${hello} What are the duration and fees for the Diploma in Early Childhood Education?`,
      },
    ],
  },
  {
    slug: "international-diploma-in-pre-school-education",
    title: "International Diploma in Pre-school Education",
    shortTitle: "Pre-school diploma (international)",
    metaDescription:
      "International Diploma in Pre-school Education: teacher training built on global early pedagogy standards.",
    share:
      "Teacher training built on global early pedagogy standards.",
    summary: "Global early pedagogy standards.",
    note: "for teachers",
    audience: ["Educators"],
    intro:
      "For educators who want their practice to meet global early pedagogy standards. This diploma looks at how young children are taught around the world and what that means in your own classroom.",
    covers: [
      "Global early pedagogy standards",
      "Preparation for teaching in pre-school settings",
      "Guidance from an experienced teacher trainer",
    ],
    image: "/images/international-diploma-class.webp",
    imageAlt: "A bright, colourful preschool learning room",
    message: `${hello} I am interested in the International Diploma in Pre-school Education. Could you share the course details, duration and fees?`,
    questions: [
      {
        label: "How is it different from the national diploma?",
        message: `${hello} How is the International Diploma in Pre-school Education different from the national Diploma in Early Childhood Education?`,
      },
      {
        label: "What are the duration and fees?",
        message: `${hello} What are the duration and fees for the International Diploma in Pre-school Education?`,
      },
    ],
  },
  {
    slug: "school-counselling",
    title: "School counselling",
    shortTitle: "School counselling",
    metaDescription:
      "School counselling for children, parents and teachers facing academic issues, with guidance on physical, social and emotional development.",
    share:
      "Support for children, parents and teachers with academic concerns, and guidance on physical, social and emotional development.",
    summary:
      "Support for children, parents and teachers with academic issues and with physical, social and emotional development.",
    note: "we listen",
    audience: ["Children", "Young parents", "Educators"],
    intro:
      "When a child is struggling at school, the child, the parents and the teacher all need support. Bhashini works with all three to solve academic issues, and tracks and guides each child's physical, social and emotional development (PSED).",
    covers: [
      "Help with academic issues, for the child, parents and teachers",
      "Tracking of physical, social and emotional development",
      "Guidance towards each PSED milestone",
    ],
    image: "/images/counselling-class.webp",
    imageAlt: "A woman talking warmly with a young girl",
    message: `${hello} I would like to talk about school counselling. Could we arrange a time to speak?`,
    questions: [
      {
        label: "My child is struggling at school. Can you help?",
        message: `${hello} My child is having difficulty at school and I would like your guidance. When could we speak?`,
      },
      {
        label: "Do you work with schools and teachers?",
        message: `${hello} Do you offer counselling support for schools and teachers as well as parents?`,
      },
    ],
  },
  {
    slug: "curriculum-design",
    title: "Curriculum design and framework",
    shortTitle: "Curriculum design",
    metaDescription:
      "Curriculum design and frameworks for preschools: a structured, age-appropriate curriculum built by an educator with 16+ years of experience.",
    share:
      "A structured, age-appropriate curriculum and framework for preschoolers.",
    summary: "Structured curriculum for preschoolers.",
    note: "for preschools",
    audience: ["Educators", "Home schoolers"],
    intro:
      "A preschool runs well when its curriculum is thought through. Bhashini designs structured curricula and frameworks for preschoolers, built on what children at each stage are ready to learn.",
    covers: [
      "A structured curriculum for preschoolers",
      "A framework your teachers can follow",
      "Grounded in early childhood milestones",
    ],
    image: "/images/curriculum-class.webp",
    imageAlt: "A teacher and a child working with learning materials at a classroom table",
    message: `${hello} I would like to discuss curriculum design for preschoolers. Could we arrange a time to speak?`,
    questions: [
      {
        label: "Can you design a curriculum for our preschool?",
        message: `${hello} We run a preschool and would like a structured curriculum. Could you tell me how you work with schools?`,
      },
      {
        label: "Do you offer a ready framework?",
        message: `${hello} Do you have a ready curriculum framework for preschoolers, or is each one designed from scratch?`,
      },
    ],
  },
];

export function getProgramme(slug: string): Programme | undefined {
  return programmes.find((p) => p.slug === slug);
}
