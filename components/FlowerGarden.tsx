"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { garden, type Flower } from "@/data/content";
import FlowerDrawing from "./FlowerDrawing";
import Petals from "./Petals";
import Picture from "./Picture";
import Reveal from "./Reveal";

const heights = ["xl:mt-16", "xl:mt-0", "xl:mt-24", "xl:mt-10", "xl:mt-2", "xl:mt-20"];
const tilts = [-2, 1.5, -1.5, 2, -1, 1.8];

function Bloom({ flower, index }: { flower: Flower; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [open, setOpen] = useState(false);
  const pressed = flower.kind === "pressed";
  const noteId = `note-${flower.kind}`;

  return (
    <li ref={ref} className={`relative ${heights[index % 6]}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={noteId}
        onClick={() => setOpen((v) => !v)}
        className="relative block w-full cursor-pointer"
      >
        {flower.photo ? (
          <span className="print relative mx-auto block aspect-[1/2] w-4/5">
            <Picture photo={flower.photo} sizes="(min-width: 1024px) 240px, 40vw" />
          </span>
        ) : (
          <>
            {pressed && (
              <span aria-hidden="true" className="absolute inset-x-[4%] -inset-y-[1%] rotate-[1.5deg]">
                <span className="grain print absolute inset-0 bg-[#f3e8d5]" />
                <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" />
              </span>
            )}
            <FlowerDrawing kind={flower.kind} bloomed={inView} className="relative mx-auto block w-full max-w-60" />
            {pressed && <span aria-hidden="true" className="tape top-[80%] left-1/2 w-16 -translate-x-1/2 rotate-[8deg]" />}
          </>
        )}
        <span className="hand relative mt-4 block text-center">{flower.name}</span>
      </button>

      <div id={noteId} aria-live="polite" className="pointer-events-none absolute inset-x-[-4%] bottom-9 z-10">
        <AnimatePresence>
          {open && (
            <motion.p
              className="grain print mx-auto max-w-60 origin-bottom px-4 py-5 text-center font-serif text-xl leading-snug font-medium text-balance md:text-2xl xl:px-3 xl:text-xl"
              initial={{ opacity: 0, y: 24, scale: 0.9, rotate: 0 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: tilts[index % 6] }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 170, damping: 20 }}
            >
              {flower.note}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}

export default function FlowerGarden() {
  return (
    <section id="garden" className="grain relative bg-ivory px-6 py-24 sm:py-32">
      <Petals count={8} seed={9} fall="150vh" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <Reveal>
            <h2 className="display">{garden.heading}</h2>
          </Reveal>
          <Reveal delay={0.15} className="prose-body max-w-[46ch] space-y-4">
            {garden.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
        <Reveal className="hand mt-14 text-center text-umber">
          <p>{garden.hint}</p>
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 items-start gap-x-6 gap-y-14 md:grid-cols-3 md:gap-x-10 xl:grid-cols-6 xl:gap-x-7">
          {garden.flowers.map((flower, i) => (
            <Bloom key={flower.kind} flower={flower} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
