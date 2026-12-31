"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { chapters } from "@/data/content";
import { scrollToId } from "@/lib/scroll";

/** A stem that grows as she reads. Buds are chapters; on phones it is just a fine line. */
export default function StemProgress({ finale }: { finale: boolean }) {
  const { scrollYProgress } = useScroll();
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { id } of chapters) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    const last = document.getElementById("finale");
    if (last) observer.observe(last);
    return () => observer.disconnect();
  }, [finale]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-40 h-[3px] origin-left bg-rose lg:hidden"
        style={{ scaleX: scrollYProgress }}
      />
      <nav aria-label="Chapters" className={`fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 transition-[opacity,visibility] duration-700 lg:block ${current === "finale" ? "invisible opacity-0" : ""}`}>
        <span aria-hidden="true" className="absolute top-3 bottom-3 left-1/2 w-px bg-[#8c7469]/50" />
        <ul className="relative">
          {chapters.map(({ id, label }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => scrollToId(id)}
                aria-label={label}
                aria-current={current === id ? "true" : undefined}
                className="group relative flex size-9 cursor-pointer items-center justify-center"
              >
                <span
                  className={`block rounded-full border border-[#7d4549] transition-all duration-500 ${current === id ? "size-3.5 bg-[#7d4549]" : "size-2 bg-ivory group-hover:size-3"}`}
                />
                <span className="hand print pointer-events-none absolute right-full mr-2 px-3 py-1.5 text-xl whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
