"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { envelope } from "@/data/content";
import { scrollToId } from "@/lib/scroll";
import FlowerDrawing from "./FlowerDrawing";
import Petals from "./Petals";

const ease = [0.3, 0.7, 0.2, 1] as const;

function focusOnArrival(button: HTMLButtonElement | null) {
  button?.focus({ preventScroll: true });
}

export default function EnvelopeIntro({ onOpened }: { onOpened: () => void }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(
      () => {
        setReady(true);
        onOpened();
      },
      reduced ? 100 : 2600,
    );
    return () => clearTimeout(timer);
    // onOpened only sets state in the parent
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, reduced]);

  return (
    <section
      aria-label={envelope.kicker}
      className="grain relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-ivory px-6 py-10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-44 -left-10 w-36 rotate-[14deg] lg:-bottom-20 lg:left-[2%] lg:w-72">
          <FlowerDrawing kind="pinkRose" bloomed />
        </div>
        <div className="absolute -bottom-40 left-[16%] hidden w-56 rotate-[24deg] lg:block">
          <FlowerDrawing kind="whiteFlower" bloomed />
        </div>
        <div className="absolute right-[17%] -bottom-44 hidden w-56 -rotate-[22deg] lg:block">
          <FlowerDrawing kind="lily" bloomed />
        </div>
        <div className="absolute -right-8 -bottom-40 w-36 -rotate-[14deg] lg:right-[3%] lg:-bottom-16 lg:w-72">
          <FlowerDrawing kind="blackRose" bloomed />
        </div>
      </div>
      <Petals count={7} seed={4} />

      <motion.div
        className="relative text-center"
        animate={open ? { opacity: 0, y: -24 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="hand text-umber">{envelope.kicker}</p>
        <h1 className="display mt-1">{envelope.heading}</h1>
        <p className="mt-2 font-serif text-2xl text-umber italic">{envelope.subheading}</p>
      </motion.div>

      <motion.div
        className="relative z-10 mt-8 aspect-[3/2] w-[min(82vw,27rem)] cursor-pointer"
        style={{ perspective: 1400 }}
        onClick={() => setOpen(true)}
        animate={open ? { y: "26%", rotate: 0 } : { y: 0, rotate: -2 }}
        whileHover={open ? undefined : { rotate: 0, y: -6 }}
        transition={{ duration: 1, ease }}
      >
        {/* inside of the envelope */}
        <div className="absolute inset-0 rounded-[3px] bg-[#c08f8c] shadow-[0_30px_60px_-20px_rgb(72_43_53/0.45)]" />

        {/* the card */}
        <motion.div
          className="grain absolute inset-x-[5%] top-[5%] z-[1] flex h-[88%] items-center justify-center bg-paper px-5 pb-[4%] text-center shadow-[0_2px_10px_rgb(72_43_53/0.2)]"
          initial={false}
          animate={open ? { y: "-82%" } : { y: 0 }}
          transition={{ duration: 1.3, delay: open ? 0.8 : 0, ease }}
          aria-hidden={!open}
        >
          <p className="font-serif text-[clamp(1.45rem,6vw,2.1rem)] leading-[1.15] font-medium">
            {envelope.cardLines.map((line, i) => (
              <motion.span
                key={line}
                className="block text-balance"
                initial={{ opacity: 0 }}
                animate={{ opacity: open ? 1 : 0 }}
                transition={{ duration: 1, delay: open ? 1.3 + i * 0.7 : 0 }}
              >
                {line}
              </motion.span>
            ))}
          </p>
        </motion.div>

        {/* front pocket */}
        <svg viewBox="0 0 300 200" className="absolute inset-0 z-[2] h-full w-full" aria-hidden="true">
          <path d="M0 3Q0 0 3 2L146 112L0 200Z" fill="#dcb3ad" />
          <path d="M300 3Q300 0 297 2L154 112L300 200Z" fill="#dcb3ad" />
          <path d="M2 200Q-1 199 3 196L140 98Q150 91 160 98L297 196Q301 199 298 200Z" fill="#e8c8c2" stroke="#cf9f9b" strokeWidth={0.7} />
        </svg>

        {/* flap */}
        <motion.div
          className="absolute inset-0 origin-top"
          initial={false}
          animate={open ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 3 }}
          transition={{
            rotateX: { duration: 0.9, ease: "easeInOut" },
            zIndex: { delay: open ? 0.45 : 0, duration: 0 },
          }}
        >
          <svg viewBox="0 0 300 200" className="h-full w-full overflow-visible" aria-hidden="true">
            <path
              d="M1 0H299Q301 2 297 5L162 116Q150 125 138 116L3 5Q-1 2 1 0Z"
              fill="#edd0ca"
              stroke="#cf9f9b"
              strokeWidth={0.7}
              style={{ filter: "drop-shadow(0 3px 4px rgb(72 43 53 / 0.22))" }}
            />
            <motion.g animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 0.3 }}>
              <path
                d="M150 91C158 88 166 93 169 99C176 103 175 113 170 118C168 126 158 129 151 127C143 130 134 126 131 119C125 113 127 104 132 99C135 92 143 89 150 91Z"
                fill="#6b2f3e"
              />
              <circle cx={150.5} cy={109.5} r={13.5} fill="#5b2533" stroke="#813f50" strokeWidth={0.9} />
              <text
                x={150.5}
                y={116.5}
                textAnchor="middle"
                fontSize={21}
                fill="#d9a9a5"
                style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 600 }}
              >
                D
              </text>
            </motion.g>
          </svg>
        </motion.div>
      </motion.div>

      <div className="relative z-10 mt-9 flex min-h-40 flex-col items-center text-center">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.div key="closed" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              <p className="prose-body mx-auto mb-6 max-w-[34ch] text-umber">{envelope.message}</p>
              <button type="button" className="button" onClick={() => setOpen(true)}>
                {envelope.button}
              </button>
            </motion.div>
          ) : (
            ready && (
              <motion.div
                key="open"
                className="mt-16"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <button
                  ref={focusOnArrival}
                  type="button"
                  className="button"
                  onClick={() => scrollToId("garden")}
                >
                  {envelope.continueButton}
                  <ArrowDown size={18} aria-hidden="true" />
                </button>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
