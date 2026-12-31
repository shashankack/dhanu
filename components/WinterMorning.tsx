"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { winter } from "@/data/content";
import { scatter } from "@/lib/scatter";
import Reveal from "./Reveal";

export default function WinterMorning() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-7%", "7%"]);

  return (
    <section
      ref={ref}
      id="winter"
      className="relative overflow-hidden bg-[linear-gradient(#f6f0e7,#f7e3c0_30%,#eec88f_58%,#8a5630)]"
    >
      <div
        aria-hidden="true"
        className="sunbeam absolute inset-0 bg-[radial-gradient(ellipse_70%_34%_at_22%_40%,rgb(255_240_200/0.95),transparent)]"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-32 sm:pt-44">
        <Reveal>
          <h2 className="display max-w-[11ch]">{winter.heading}</h2>
        </Reveal>
        <div className="mt-10 max-w-[34ch] space-y-6 font-serif text-2xl leading-snug font-medium md:ml-auto md:text-[1.75rem]">
          {winter.copy.map((p, i) => (
            <Reveal key={p} delay={i * 0.2}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="relative mt-4 h-[70svh] [mask-image:linear-gradient(transparent,#000_38%)] md:mt-0 md:h-auto md:aspect-[16/9]">
        <motion.div className="absolute inset-x-0 -inset-y-[8%]" style={{ y }}>
          <Image src={winter.background} alt="" fill sizes="(min-width: 768px) 100vw, 160vw" className="object-cover object-[38%_50%]" />
        </motion.div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {Array.from({ length: 30 }, (_, i) => (
          <span
            key={i}
            className="dust"
            style={
              {
                left: `${Math.round(scatter(i, 1) * 100)}%`,
                top: `${Math.round(30 + scatter(i, 2) * 65)}%`,
                width: `${(2 + scatter(i, 3) * 4).toFixed(1)}px`,
                aspectRatio: 1,
                "--t": `${(7 + scatter(i, 4) * 9).toFixed(1)}s`,
                "--d": `${(-scatter(i, 5) * 14).toFixed(1)}s`,
                "--x": `${Math.round((scatter(i, 6) - 0.5) * 80)}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </section>
  );
}
