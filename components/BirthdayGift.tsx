"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { gift } from "@/data/content";
import Picture from "./Picture";
import Reveal from "./Reveal";
import TornEdge from "./TornEdge";

export default function BirthdayGift() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = gift.hotspots.find((h) => h.id === activeId);

  return (
    <section id="gift" className="grain relative bg-[#ecd6cf] px-6 py-24 sm:py-32">
      <TornEdge colour="#ecd6cf" seed={2} />
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_minmax(0,28rem)] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <h2 className="display">{gift.heading}</h2>
            <p className="hand mt-5 text-[2.1rem] text-[#7d4549]">{gift.supporting}</p>
          </Reveal>
          <Reveal delay={0.1} className="prose-body mt-8 max-w-[44ch] space-y-5">
            {gift.copy.slice(0, -1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-[22ch] font-serif text-3xl leading-tight font-medium italic">
              {gift.copy[gift.copy.length - 1]}
            </p>
          </Reveal>
        </div>

        <div className="mx-auto w-full max-w-[28rem]">
          <motion.figure
            className="print relative p-3 pb-5 sm:p-4 sm:pb-6"
            initial={{ rotate: -3.5, opacity: 0, y: 40 }}
            whileInView={{ rotate: 1.2, opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <span aria-hidden="true" className="tape -top-3 left-8 z-10 -rotate-6" />
            <span aria-hidden="true" className="tape -top-2 right-6 z-10 rotate-[5deg]" />
            <div
              className="relative overflow-hidden bg-[#2f2025]"
              style={{ aspectRatio: `${gift.photo.width} / ${gift.photo.height}` }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ filter: "blur(16px)" }}
                whileInView={{ filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 2.2, delay: 0.3 }}
              >
                <motion.div
                  className="absolute inset-0"
                  animate={
                    active
                      ? { scale: 1.9, x: `${(50 - active.x) * 0.9}%`, y: `${(50 - active.y) * 0.9}%` }
                      : { scale: 1, x: "0%", y: "0%" }
                  }
                  transition={{ duration: 1, ease: [0.3, 0.7, 0.2, 1] }}
                >
                  <Picture photo={gift.photo} sizes="(min-width: 640px) 850px, 170vw" />
                </motion.div>
              </motion.div>

              {!active &&
                gift.hotspots.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    aria-label={h.label}
                    onClick={() => setActiveId(h.id)}
                    className="absolute flex size-12 -translate-1/2 cursor-pointer items-center justify-center text-ivory"
                    style={{ left: `${h.x}%`, top: `${h.y}%` }}
                  >
                    <span className="hotspot-ring absolute size-8 rounded-full border-2 border-ivory" />
                    <span className="size-4 rounded-full border-2 border-burgundy bg-ivory shadow-md" />
                  </button>
                ))}

              {active && (
                <button
                  type="button"
                  autoFocus
                  aria-label={gift.closeLabel}
                  onClick={() => setActiveId(null)}
                  className="absolute inset-0 cursor-zoom-out -outline-offset-4"
                />
              )}

              {/* the note lands just under the detail she tapped */}
              <div
                aria-live="polite"
                className="pointer-events-none absolute inset-x-4"
                style={{ top: `${(active?.y ?? 50) + 13}%` }}
              >
                <AnimatePresence>
                  {active && (
                    <motion.p
                      key={active.id}
                      className="grain print mx-auto max-w-72 px-5 py-4 text-center font-serif text-xl leading-snug font-medium text-balance sm:text-2xl"
                      initial={{ opacity: 0, y: 18, rotate: 0 }}
                      animate={{ opacity: 1, y: 0, rotate: -1.5 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, delay: 0.35 }}
                    >
                      {active.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <figcaption className="hand px-1 pt-4 text-center">{gift.caption}</figcaption>
          </motion.figure>

          <p className="hand mt-8 text-center text-umber">{gift.hint}</p>
        </div>
      </div>
    </section>
  );
}
