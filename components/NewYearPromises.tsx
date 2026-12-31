"use client";

import { motion } from "framer-motion";
import { promises } from "@/data/content";
import Petals from "./Petals";
import Reveal from "./Reveal";
import TornEdge from "./TornEdge";

const indents = ["", "md:ml-[9%]", "md:ml-[4%]", "md:ml-[16%]", "md:ml-[7%]", "md:ml-[2%]"];

export default function NewYearPromises() {
  return (
    <section id="promises" className="grain relative bg-[#d5d8c6] px-6 py-24 sm:py-36">
      <TornEdge colour="#d5d8c6" seed={11} />
      <Petals count={6} seed={21} fall="140vh" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <h2 className="display max-w-[13ch]">{promises.heading}</h2>
        </Reveal>
        <ul className="mt-16 space-y-8 sm:mt-20 sm:space-y-10">
          {promises.items.map((item, i) => (
            <li key={item} className={indents[i % indents.length]}>
              <motion.div
                className="flex items-start gap-4 sm:gap-6"
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, margin: "0px 0px -14% 0px" }}
              >
                <svg viewBox="0 0 40 40" aria-hidden="true" className="mt-0.5 size-8 shrink-0 sm:size-11">
                  <motion.path
                    d="M7 35C14 26 20 17 33 6M15 25C8 25 5 20 5 14C12 14 16 18 15 25ZM22 17C21 9 24 5 30 2C32 9 29 15 22 17ZM19 21C24 27 30 27 36 23C32 17 25 16 19 21Z"
                    fill="none"
                    stroke="#5e6650"
                    strokeWidth={1.7}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    variants={{ hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1 } }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                  />
                </svg>
                <motion.p
                  className="font-serif text-[clamp(1.75rem,4.4vw,3.25rem)] leading-[1.08] font-medium text-balance"
                  variants={{ hidden: { opacity: 0, x: 24 }, shown: { opacity: 1, x: 0 } }}
                  transition={{ duration: 0.9, delay: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  {item}
                </motion.p>
              </motion.div>
            </li>
          ))}
        </ul>
        <motion.div
          className="grain print relative mt-24 ml-auto max-w-80 px-7 py-8 md:mr-[8%]"
          initial={{ opacity: 0, rotate: -6, y: 30 }}
          whileInView={{ opacity: 1, rotate: 2.5, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: "spring", stiffness: 90, damping: 14 }}
        >
          <span aria-hidden="true" className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" />
          <p className="hand text-[2rem]">
            {promises.psLabel} {promises.ps}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
