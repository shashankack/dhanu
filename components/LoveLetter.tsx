"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { letter } from "@/data/content";
import Reveal from "./Reveal";
import TornEdge from "./TornEdge";

/** Words appear one after another, like ink, once the line is on screen. */
function Ink({ text, all, className = "", pace = 0.032 }: { text: string; all: boolean; className?: string; pace?: number }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -14% 0px" });
  const reduced = useReducedMotion();
  const shown = all || inView || reduced;
  const instant = all || reduced;

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          style={{
            opacity: shown ? 1 : 0,
            transition: instant ? "none" : `opacity 0.5s ease ${(i * pace).toFixed(2)}s`,
          }}
        >
          {word}{" "}
        </span>
      ))}
    </p>
  );
}

export default function LoveLetter() {
  const [all, setAll] = useState(false);
  const last = letter.paragraphs.length - 1;

  return (
    <section id="letter" className="grain relative bg-[#dcc7b0] px-4 pt-20 pb-28 sm:px-6 sm:pt-28 sm:pb-40">
      <TornEdge colour="#dcc7b0" seed={8} />

      {/* the cover */}
      <motion.div
        className="relative mx-auto aspect-[1122/1402] w-full max-w-[40rem] shadow-[0_30px_70px_-25px_rgb(72_43_53/0.6)]"
        initial={{ opacity: 0, y: 50, rotate: 1.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: -1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <Image src={letter.cover} alt="" fill sizes="(min-width: 700px) 640px, 100vw" className="object-cover" />
        <h2 className="absolute top-[43%] left-[25%] w-[55%] font-serif text-[clamp(2.1rem,9.4vw,4.1rem)] leading-[0.98] font-medium tracking-[-0.02em]">
          {letter.heading}
        </h2>
      </motion.div>

      {/* the letter */}
      <article className="grain relative mx-auto -mt-10 max-w-[46rem] bg-paper px-6 py-14 shadow-[0_2px_3px_rgb(72_43_53/0.15),0_40px_80px_-30px_rgb(72_43_53/0.55)] sm:-mt-14 sm:px-20 sm:py-24">
        {/* fold lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_calc(33.3%-14px),rgb(115_87_76/0.09)_33.3%,rgb(255_255_255/0.7)_calc(33.3%+1px),transparent_calc(33.3%+16px),transparent_calc(66.6%-14px),rgb(115_87_76/0.09)_66.6%,rgb(255_255_255/0.7)_calc(66.6%+1px),transparent_calc(66.6%+16px))]"
        />
        <div className="relative">
          <button
            type="button"
            disabled={all}
            onClick={() => setAll(true)}
            className={`mb-10 min-h-11 cursor-pointer text-sm text-umber underline decoration-rose underline-offset-4 transition-opacity hover:text-burgundy ${all ? "pointer-events-none opacity-0" : ""}`}
          >
            {letter.revealAll}
          </button>
          <Ink text={letter.greeting} all={all} pace={0.3} className="hand text-5xl" />
          <div className="mt-8 space-y-7 font-serif text-[1.375rem] leading-[1.6] font-medium text-pretty sm:text-2xl sm:leading-[1.6]">
            {letter.paragraphs.map((p, i) => (
              <Ink key={p} text={p} all={all} className={i === last ? "pt-4 text-[1.35em] leading-tight" : ""} />
            ))}
          </div>
          <Ink text={letter.love} all={all} pace={0.25} className="hand mt-8 text-5xl text-[#8a3f4c]" />
          <Reveal className="mt-14 text-right">
            <p className="font-serif text-2xl italic">{letter.signOff}</p>
            <p className="hand mt-1 text-6xl">{letter.signature}</p>
          </Reveal>
        </div>
      </article>
    </section>
  );
}
