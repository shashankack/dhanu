import { scatter } from "@/lib/scatter";

/** A strip of torn paper that joins one section to the next. */
export default function TornEdge({ colour, seed = 1 }: { colour: string; seed?: number }) {
  const steps = 90;
  const edge = (lift: number) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const y = 38 - lift + Math.sin(i / 7 + seed) * 12 + scatter(i, seed) * 17;
      return `${((i / steps) * 100).toFixed(2)}% ${y.toFixed(1)}%`;
    }).join(",");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-7 -translate-y-[calc(100%-1px)] sm:h-10"
    >
      <div className="absolute inset-0 bg-[#fffaf0]" style={{ clipPath: `polygon(${edge(12)},100% 100%,0 100%)` }} />
      <div
        className="grain absolute inset-0"
        style={{ backgroundColor: colour, clipPath: `polygon(${edge(0)},100% 100%,0 100%)` }}
      />
    </div>
  );
}
