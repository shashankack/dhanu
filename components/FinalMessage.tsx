"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { finale } from "@/data/content";
import Petals from "./Petals";

export default function FinalMessage() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const show = (delay: number, y = 16) => ({
    initial: { opacity: 0, y },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.4, delay, ease: [0.2, 0.7, 0.2, 1] as const },
  });

  return (
    <section
      ref={ref}
      id="finale"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-night text-ivory md:justify-center"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[56svh] [mask-image:linear-gradient(#000_55%,transparent)] md:inset-y-0 md:right-0 md:left-[30%] md:h-auto md:[mask-image:linear-gradient(to_right,transparent,#000_45%)]"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 3.5, ease: "easeOut" }}
      >
        <Image src={finale.background} alt="" fill sizes="(min-width: 768px) 110vw, 220vw" className="object-cover object-[60%_50%]" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-[46svh] pb-14 md:py-20">
        <motion.h2 className="display" {...show(1.4)}>
          {finale.heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </motion.h2>
        <motion.p className="mt-6 max-w-[26ch] text-balance font-serif text-2xl leading-snug text-blush md:text-3xl" {...show(3)}>
          {finale.text}
        </motion.p>
        <motion.p className="mt-10 font-serif text-3xl font-medium italic md:mt-14 md:text-5xl" {...show(4.8)}>
          {finale.message}
        </motion.p>
        <motion.p className="hand mt-6 text-blush" {...show(6.2, 0)}>
          {finale.signature}
        </motion.p>
      </div>

      {/* one last fall of petals, after the message has arrived */}
      {inView && (
        <div className="pointer-events-none absolute inset-0 z-20">
          <Petals once wait={5.6} count={28} seed={33} opacity={0.9} />
        </div>
      )}
    </section>
  );
}
