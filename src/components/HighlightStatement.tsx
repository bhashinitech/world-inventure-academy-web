"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Highlighter colours, all tints of the site palette.
const markers = ["#f1ebb2", "#a9c4e4", "#f6c9cf", "#bfe3c9"];

/**
 * A pinned statement that is revealed letter by letter as you scroll: each
 * letter first appears as a block of highlighter, then becomes ink.
 * Technique adapted from Made With GSAP, effect 129 ("Digital letter reveal").
 */
export function HighlightStatement({ text }: { text: string }) {
  const root = useRef<HTMLElement>(null);
  const line = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(line.current!, {
          type: "words,chars",
          aria: "auto",
        });
        const chars = split.chars as HTMLElement[];
        gsap.set(chars, { color: "transparent" });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=90%",
            pin: true,
            scrub: 0.5,
          },
        });

        chars.forEach((char, i) => {
          const marker = markers[(i * 7 + Math.floor(i / 3)) % markers.length];
          tl.set(char, { backgroundColor: marker }, i)
            .set(char, { color: "#1e2850" }, i + 2.5)
            .set(char, { backgroundColor: "transparent" }, i + 4);
        });
        tl.to({}, { duration: chars.length * 0.12 });

        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="flex min-h-[100svh] items-center border-y border-rule-blue bg-paper"
    >
      <p
        ref={line}
        className="shell text-center font-display max-w-[22ch] text-[clamp(2rem,6.4vw,4.5rem)] leading-[1.12] text-balance"
      >
        {text}
      </p>
    </section>
  );
}
