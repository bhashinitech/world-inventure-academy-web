"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * A vertical thread with milestone dots. The thread fills as you read down,
 * which is the "milestone tracking" idea made visible.
 */
export function MilestoneThread({
  items,
}: {
  items: { title: string; body: ReactNode }[];
}) {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-thread]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top 75%",
              end: "bottom 60%",
              scrub: 0.4,
            },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-dot]").forEach((dot) => {
          gsap.fromTo(
            dot,
            { scale: 0.4, backgroundColor: "#fdfdf8" },
            {
              scale: 1,
              backgroundColor: "#1a7f3e",
              duration: 0.35,
              ease: "back.out(2.5)",
              scrollTrigger: {
                trigger: dot,
                start: "top 68%",
                toggleActions: "play none none reverse",
              },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="relative">
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[0.5rem] w-[2px] -translate-x-1/2 bg-rule-blue"
      />
      <span
        data-thread
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[0.5rem] w-[2px] origin-top -translate-x-1/2 bg-leaf"
      />
      {items.map((item) => (
        <li key={item.title} className="relative pb-10 pl-10 last:pb-0 md:pb-14 md:pl-14">
          <span
            data-dot
            aria-hidden="true"
            className="absolute top-1.5 left-0 size-4 rounded-full bg-leaf ring-2 ring-leaf"
          />
          <h3 className="text-2xl leading-snug md:text-[1.75rem]">{item.title}</h3>
          <p className="mt-2 max-w-[52ch] text-ink-soft">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** Gentle parallax for one photograph inside a clipped frame. */
export function ParallaxFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-parallax]",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`relative overflow-hidden ${className}`}>
      <div data-parallax className="absolute inset-x-0 -inset-y-[7%] will-change-transform">
        {children}
      </div>
    </div>
  );
}
