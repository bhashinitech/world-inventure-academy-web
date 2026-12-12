"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Ruled } from "./Ruled";
import { WhatsAppLink } from "./WhatsAppLink";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const lines = ["Speak clearly.", "Write neatly.", "Take your time."];

/** Prints pinned up like work on a classroom board. Outer two hide on phones. */
const prints = [
  { src: "/images/homeschooling-class.webp", alt: "A parent helping a child with schoolwork at home", rotate: -7, lift: 34, edge: true },
  { src: "/images/handwriting-class.webp", alt: "A girl writing at a wooden desk", rotate: -3, lift: 10 },
  { src: "/images/classroom-class.webp", alt: "A teacher sitting with young children in a classroom", rotate: 0, lift: 0 },
  { src: "/images/spoken-english-class.webp", alt: "Smiling school children raising their hands", rotate: 3, lift: 10 },
  { src: "/images/counselling-class.webp", alt: "A woman talking warmly with a young girl", rotate: 7, lift: 34, edge: true },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-print]");
      const fan = (i: number) => ({
        rotation: prints[i].rotate,
        y: prints[i].lift,
        xPercent: 0,
      });

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        cards.forEach((card, i) => gsap.set(card, fan(i)));
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: 0.15 });

        // The ruling is drawn first, like a page being lined.
        tl.to("[data-rule] > i", {
          scaleX: 1,
          duration: 1,
          ease: "power3.out",
          stagger: 0.035,
        });

        // Then each line is written, left to right, at a hand's pace.
        gsap.utils.toArray<HTMLElement>("[data-write]").forEach((el, i) => {
          tl.to(
            el,
            {
              clipPath: "inset(-40% 0% -40% 0)",
              duration: 0.95 + el.textContent!.length * 0.02,
              ease: "power1.inOut",
            },
            i === 0 ? "-=0.55" : ">-0.1",
          );
        });

        // The prints start as one neat stack and fan out as they scroll in.
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { rotation: 0, y: 70, xPercent: (2 - i) * 62 },
            {
              ...fan(i),
              ease: "none",
              scrollTrigger: {
                trigger: "[data-fan]",
                start: "top 96%",
                end: "top 42%",
                scrub: 0.6,
              },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-clip">
      <p className="pt-10 md:pt-14" aria-label={lines.join(" ")}>
        {lines.map((line) => (
          <Ruled key={line} write className="ruled-center">
            <span aria-hidden="true">{line}</span>
          </Ruled>
        ))}
      </p>

      <div className="shell pt-10 text-center md:pt-14">
        <h1 className="mx-auto max-w-[20ch] text-[clamp(2rem,5.6vw,3.5rem)] leading-[1.1]">
          Patient teaching for children, parents and teachers.
        </h1>
        <p className="mx-auto mt-5 max-w-[54ch] text-lg text-ink-soft">
          World Inventure Academy is Bhashini&rsquo;s teaching practice. Home
          schooling support, Kannada, handwriting and spoken English for
          learners, and diplomas, counselling and curriculum design for the
          people who teach them.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppLink />
          <Link href="/programmes" className="btn btn-ghost">
            See all programmes
          </Link>
        </div>
      </div>

      <div
        data-fan
        className="mx-auto flex max-w-[76rem] justify-center px-2 pt-14 pb-20 md:pt-20 md:pb-28"
      >
        {prints.map((print, i) => (
          <figure
            key={print.src}
            data-print
            style={{ zIndex: 5 - Math.abs(2 - i) }}
            className={`relative -mx-[3.5vw] w-[40vw] max-w-[15.5rem] shrink-0 bg-white p-1.5 shadow-[0_18px_36px_-20px_rgba(30,40,80,0.55)] ring-1 ring-ink/10 will-change-transform sm:-mx-3 sm:w-[21vw] sm:p-2 ${print.edge ? "hidden sm:block" : ""}`}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={print.src}
                alt={print.alt}
                fill
                sizes="(min-width: 640px) 21vw, 40vw"
                className="object-cover"
              />
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
