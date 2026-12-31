"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { almost } from "@/data/content";
import { scrollToId } from "@/lib/scroll";
import TornEdge from "./TornEdge";

/** Pretends to be the end. It isn't. */
export default function Almost({ done, onContinue }: { done: boolean; onContinue: () => void }) {
  return (
    <section className="grain relative flex min-h-[72svh] flex-col items-center justify-center bg-ivory px-6 py-24 text-center">
      <TornEdge colour="#f6f0e7" seed={14} />
      <motion.p
        className="font-serif text-5xl font-medium italic"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 1.2 }}
      >
        {almost.end}
      </motion.p>
      <motion.button
        type="button"
        onClick={() => {
          onContinue();
          // wait for the last screen to be on the page
          setTimeout(() => scrollToId("finale"), done ? 0 : 80);
        }}
        className="hand mt-16 inline-flex min-h-12 cursor-pointer items-center gap-3 px-4 text-[2rem] text-[#7d4549] hover:text-burgundy"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 2.4 }}
      >
        {almost.wait}
        <ArrowDown size={20} aria-hidden="true" />
      </motion.button>
    </section>
  );
}
