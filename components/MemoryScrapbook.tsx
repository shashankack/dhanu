"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { scrapbook, type Photo, type Spread } from "@/data/content";
import { holdScroll } from "@/lib/scroll";
import Picture from "./Picture";
import Reveal from "./Reveal";
import TornEdge from "./TornEdge";

type Open = (photo: Photo, caption: string) => void;

function Clip({ photo, sizes, large = false }: { photo: Photo; sizes: string; large?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    seen.observe(video);
    return () => seen.disconnect();
  }, [reduced]);

  if (failed) return <Picture photo={photo} sizes={sizes} />;
  return (
    <video
      ref={ref}
      src={photo.video}
      poster={photo.src}
      muted
      loop
      playsInline
      // with reduced motion nothing plays by itself, so offer a play button
      controls={large && !!reduced}
      onClick={large && reduced ? (e) => e.stopPropagation() : undefined}
      preload="metadata"
      aria-label={photo.alt}
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover"
      style={{ objectPosition: photo.focus }}
    />
  );
}

function Polaroid({
  photo,
  caption,
  tilt,
  ratio,
  className,
  onOpen,
  drift = 0,
  taped = false,
}: {
  photo: Photo;
  caption: string;
  tilt: number;
  ratio: string;
  className: string;
  onOpen: Open;
  drift?: number;
  taped?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [drift, -drift]);
  const sizes = "(min-width: 1024px) 560px, 80vw";

  return (
    <motion.div ref={ref} style={{ y }} className={`relative hover:z-20 focus-within:z-20 ${className}`}>
      <motion.button
        type="button"
        onClick={() => onOpen(photo, caption)}
        className="print relative block w-full cursor-zoom-in p-2.5 pb-10 sm:p-3 sm:pb-14"
        initial={{ opacity: 0, rotate: tilt * 3, y: 40 }}
        whileInView={{ opacity: 1, rotate: tilt, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        whileHover={{ rotate: tilt * 0.2, scale: 1.025 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 110, damping: 18 }}
      >
        {taped && <span aria-hidden="true" className="tape -top-3 left-1/2 z-10 -translate-x-1/2 -rotate-2" />}
        <span className="relative block overflow-hidden bg-[#d9cbbb]" style={{ aspectRatio: ratio }}>
          {photo.video ? <Clip photo={photo} sizes={sizes} /> : <Picture photo={photo} sizes={sizes} />}
        </span>
      </motion.button>
    </motion.div>
  );
}

function Caption({ children, className = "" }: { children: string; className?: string }) {
  return (
    <Reveal className={className}>
      <p className="max-w-[20ch] font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.08] font-medium text-balance">
        {children}
      </p>
    </Reveal>
  );
}

/** Each page of the scrapbook is laid out by hand. */
function Page({ spread, onOpen }: { spread: Spread; onOpen: Open }) {
  const { caption, photos } = spread;
  const [a, b, c] = photos;
  const common = { caption, onOpen };

  switch (spread.id) {
    case "doodles":
      return (
        <div className="grid items-center gap-8 md:grid-cols-12">
          {a && <Polaroid {...common} photo={a} tilt={-3} ratio="6 / 7" taped className="w-[82%] md:col-span-5 md:w-full" />}
          <Caption className="md:col-span-5 md:col-start-7">{caption}</Caption>
        </div>
      );
    case "conversations":
      return (
        <div className="grid items-end gap-8 md:grid-cols-12">
          <Caption className="order-2 justify-self-end text-right md:order-1 md:col-span-5 md:col-start-2 md:pb-16">{caption}</Caption>
          {a && <Polaroid {...common} photo={a} tilt={2.4} ratio="1 / 1" drift={24} className="order-1 w-[84%] justify-self-end md:order-2 md:col-span-5 md:col-start-8 md:w-full" />}
        </div>
      );
    case "food":
      return (
        <div>
          <div className="grid grid-cols-12 items-end">
            {a && <Polaroid {...common} photo={a} tilt={-1.4} ratio="4 / 3" taped className="col-span-12 md:col-span-8" />}
            {b && <Polaroid {...common} photo={b} tilt={4} ratio="4 / 5" drift={30} className="z-10 col-span-7 col-start-6 -mt-10 md:col-span-4 md:col-start-9 md:mt-0 md:-ml-14 md:translate-y-16" />}
          </div>
          <Caption className="mt-10 md:mt-12 md:ml-[8%]">{caption}</Caption>
        </div>
      );
    case "teasing":
      return (
        <div className="grid grid-cols-12 items-center gap-y-10">
          {a && <Polaroid {...common} photo={a} tilt={-4} ratio="4 / 5" className="z-10 col-span-7 md:col-span-4" />}
          {b && <Polaroid {...common} photo={b} tilt={3} ratio="3 / 5" drift={34} className="col-span-5 mt-24 -ml-4 md:col-span-3 md:mt-32 md:-ml-6" />}
          <Caption className="col-span-12 md:col-span-4 md:col-start-9">{caption}</Caption>
        </div>
      );
    case "ordinary":
      return (
        <div>
          <Caption className="mb-12 md:ml-[34%]">{caption}</Caption>
          <div className="grid grid-cols-12 items-start gap-y-4">
            {a && <Polaroid {...common} photo={a} tilt={-2.5} ratio="5 / 4" className="col-span-10 md:col-span-5" />}
            {b && <Polaroid {...common} photo={b} tilt={2} ratio="4 / 5" drift={26} taped className="z-10 col-span-7 -mt-6 md:col-span-4 md:mt-16 md:-ml-8" />}
            {c && <Polaroid {...common} photo={c} tilt={-3} ratio="4 / 5" className="col-span-5 mt-10 -ml-4 md:col-span-3 md:mt-2 md:-ml-4" />}
          </div>
        </div>
      );
  }
}

export default function MemoryScrapbook() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState<{ photo: Photo; caption: string } | null>(null);

  const open: Open = (photo, caption) => {
    setShown({ photo, caption });
    dialog.current?.showModal();
    holdScroll(true);
  };

  return (
    <section id="scrapbook" className="grain relative overflow-x-clip bg-ivory px-6 py-24 sm:py-32">
      <TornEdge colour="#f6f0e7" seed={5} />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="display">
            {scrapbook.heading.map((line, i) => (
              <span key={line} className={`block ${i ? "text-[0.72em] text-[#96595b] italic" : ""}`}>
                {line}
              </span>
            ))}
          </h2>
          <p className="hand mt-6 text-umber">{scrapbook.hint}</p>
        </Reveal>
        <div className="mt-16 space-y-28 sm:mt-20 md:space-y-40">
          {scrapbook.spreads.map((spread) => (
            <Page key={spread.id} spread={spread} onOpen={open} />
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo"
        data-lenis-prevent
        onClose={() => {
          setShown(null);
          holdScroll(false);
        }}
        onClick={() => dialog.current?.close()}
        className="m-auto max-h-none max-w-none bg-transparent"
      >
        {shown && (
          <figure className="flex cursor-zoom-out flex-col items-center gap-5 px-4">
            <div
              className="relative h-[min(74svh,calc(90vw/var(--ratio)))]"
              style={
                {
                  aspectRatio: `${shown.photo.width} / ${shown.photo.height}`,
                  "--ratio": shown.photo.width / shown.photo.height,
                } as React.CSSProperties
              }
            >
              {shown.photo.video ? (
                <Clip photo={shown.photo} sizes="90vw" large />
              ) : (
                <Picture photo={shown.photo} sizes="90vw" fit="contain" />
              )}
            </div>
            <figcaption className="hand max-w-[34ch] text-center text-ivory">{shown.caption}</figcaption>
          </figure>
        )}
        <button
          type="button"
          aria-label="Close photo"
          className="fixed top-4 right-4 flex size-12 cursor-pointer items-center justify-center text-ivory"
        >
          <X size={26} aria-hidden="true" />
        </button>
      </dialog>
    </section>
  );
}
