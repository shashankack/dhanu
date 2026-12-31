import { scatter } from "@/lib/scatter";

const colours = ["#e8c8c2", "#d9a9a5", "#b77c7b", "#efdcd4"];

/** Petals drifting behind the content. Purely decorative. */
export default function Petals({
  count = 8,
  seed = 1,
  once = false,
  wait = 0,
  fall = "110vh",
  opacity = 0.7,
}: {
  count?: number;
  seed?: number;
  once?: boolean;
  /** Seconds before a single fall begins. */
  wait?: number;
  fall?: string;
  opacity?: number;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const size = 12 + scatter(i, seed) * 14;
        const time = once ? 6 + scatter(i, seed + 1) * 5 : 16 + scatter(i, seed + 1) * 14;
        const delay = once ? wait + scatter(i, seed + 2) * 5 : -scatter(i, seed + 2) * 30;
        return (
          <span
            key={i}
            className={`drift ${once ? "once" : ""}`}
            style={
              {
                left: `${Math.round(scatter(i, seed + 3) * 100)}%`,
                "--t": `${time.toFixed(1)}s`,
                "--d": `${delay.toFixed(1)}s`,
                "--x": `${Math.round((scatter(i, seed + 4) - 0.3) * 200)}px`,
                "--o": opacity,
                "--fall": fall,
              } as React.CSSProperties
            }
          >
            <svg width={size.toFixed(1)} viewBox="0 0 20 26">
              <path d="M10 26C2 20-2 10 4 3C7 0 9 3 10 4C12 1 15 0 17 4C21 12 17 21 10 26Z" fill={colours[i % 4]} />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
