import type { FlowerKind } from "@/data/content";
import { scatter } from "@/lib/scatter";

/**
 * Ink-and-wash flowers, drawn in code. The outline and the colour are slightly
 * out of register, the way they are when someone colours in a pen drawing.
 */

type Ring = {
  count: number;
  length: number;
  width: number;
  turn: number;
  fill: string;
  fold?: boolean;
};

type Look = {
  rings: Ring[];
  ink: string;
  wash: string;
  stem: string;
  leaf: string;
  point: number;
  thorns?: boolean;
  centre: "swirl" | "stamens" | "seed" | "lily";
  squash: number;
  /** Long pointed petals with freckles, like a lily. */
  lance?: boolean;
};

const looks: Record<Exclude<FlowerKind, "orchid">, Look> = {
  lily: {
    rings: [
      { count: 3, length: 84, width: 36, turn: 60, fill: "#edc7c4" },
      { count: 3, length: 82, width: 46, turn: 0, fill: "#f3d8d3" },
    ],
    ink: "#7d4549",
    wash: "#d98f95",
    stem: "#6f7a5c",
    leaf: "#a3ab8f",
    point: 0,
    centre: "lily",
    squash: 0.88,
    lance: true,
  },
  pinkRose: {
    rings: [
      { count: 6, length: 66, width: 46, turn: 8, fill: "#efd3cc", fold: true },
      { count: 5, length: 52, width: 40, turn: 40, fill: "#e6bdb7", fold: true },
      { count: 5, length: 38, width: 31, turn: 12, fill: "#d9a5a1", fold: true },
      { count: 4, length: 25, width: 22, turn: 50, fill: "#c98d8b", fold: true },
    ],
    ink: "#6d3d48",
    wash: "#d58f8d",
    stem: "#6f7a5c",
    leaf: "#a3ab8f",
    point: 0.02,
    centre: "swirl",
    squash: 0.9,
  },
  whiteFlower: {
    rings: [
      { count: 7, length: 68, width: 36, turn: 0, fill: "#f3ede0" },
      { count: 7, length: 56, width: 30, turn: 26, fill: "#fdfaf3" },
    ],
    ink: "#73574c",
    wash: "#d9cdb4",
    stem: "#7c8769",
    leaf: "#aab296",
    point: 0.04,
    centre: "stamens",
    squash: 0.84,
  },
  blackRose: {
    rings: [
      { count: 7, length: 68, width: 42, turn: 4, fill: "#432630", fold: true },
      { count: 6, length: 54, width: 36, turn: 34, fill: "#381d27", fold: true },
      { count: 5, length: 39, width: 29, turn: 10, fill: "#2e151e", fold: true },
      { count: 4, length: 25, width: 21, turn: 48, fill: "#230e16", fold: true },
    ],
    ink: "#a3707a",
    wash: "#5d3340",
    stem: "#4a4a3a",
    leaf: "#697058",
    point: 0.16,
    thorns: true,
    centre: "swirl",
    squash: 0.9,
  },
  pressed: {
    rings: [
      { count: 5, length: 60, width: 50, turn: -8, fill: "#c9979a" },
    ],
    ink: "#84525a",
    wash: "#b0757c",
    stem: "#8a8566",
    leaf: "#b3ae8c",
    point: -0.05,
    centre: "seed",
    squash: 1,
  },
};

const n = (v: number) => Math.round(v * 100) / 100;

function petalPath(l: number, w: number, point: number) {
  const h = w / 2;
  const tip = n(-l * (1 + point));
  return `M0 0C${n(-h * 0.5)} ${n(-l * 0.16)} ${n(-h * 1.35)} ${n(-l * 0.5)} ${n(-h * 1.02)} ${n(-l * 0.8)}C${n(-h * 0.82)} ${n(-l * 1.02)} ${n(-h * 0.24)} ${n(-l * 0.97)} 0 ${tip}C${n(h * 0.28)} ${n(-l * 0.96)} ${n(h * 0.86)} ${n(-l * 1)} ${n(h * 1.02)} ${n(-l * 0.78)}C${n(h * 1.3)} ${n(-l * 0.5)} ${n(h * 0.5)} ${n(-l * 0.16)} 0 0Z`;
}

function lancePath(l: number, w: number) {
  const h = w / 2;
  return `M0 0C${n(-h * 0.7)} ${n(-l * 0.14)} ${n(-h * 1.7)} ${n(-l * 0.6)} ${n(w * 0.06)} ${n(-l)}C${n(h * 1.6)} ${n(-l * 0.62)} ${n(h * 0.8)} ${n(-l * 0.14)} 0 0Z`;
}

function Petals({ look }: { look: Look }) {
  let index = 0;
  return look.rings.flatMap((ring, r) =>
    Array.from({ length: ring.count }, (_, i) => {
      const k = index++;
      const l = ring.length * (0.92 + scatter(k, 3) * 0.16);
      const w = ring.width * (0.94 + scatter(k, 7) * 0.16);
      const angle = ring.turn + (360 / ring.count) * i + (scatter(k, 5) - 0.5) * 10;
      const d = look.lance ? lancePath(l, w) : petalPath(l, w, look.point);
      return (
        <g key={`${r}-${i}`} transform={`rotate(${n(angle)})`}>
          <g className="petal" style={{ "--i": k } as React.CSSProperties}>
            <path d={d} fill={ring.fill} />
            <path
              d={look.lance ? lancePath(l * 0.8, w * 0.5) : petalPath(l * 0.72, w * 0.62, 0)}
              fill={look.wash}
              opacity={0.28}
              transform="translate(1.5 1)"
            />
            <path d={d} fill="none" stroke={look.ink} strokeWidth={1.05} strokeLinejoin="round" />
            {look.lance &&
              Array.from({ length: 9 }, (_, s) => (
                <circle
                  key={s}
                  cx={n((scatter(s + k * 9, 13) - 0.5) * w * 0.42)}
                  cy={n(-l * (0.24 + scatter(s + k * 9, 17) * 0.3))}
                  r={0.95}
                  fill="#94404e"
                />
              ))}
            {ring.fold ? (
              <path
                d={`M${n(-w * 0.46)} ${n(-l * 0.72)}Q${n(-w * 0.1)} ${n(-l * 0.98)} ${n(w * 0.44)} ${n(-l * 0.7)}`}
                fill="none"
                stroke={look.ink}
                strokeWidth={0.75}
                opacity={0.7}
              />
            ) : (
              [-0.2, 0, 0.2].map((s) => (
                <path
                  key={s}
                  d={`M${n(s * 6)} ${n(-l * 0.2)}Q${n(w * s * 1.1)} ${n(-l * 0.5)} ${n(w * s * 1.3)} ${n(-l * (0.84 - Math.abs(s) * 0.4))}`}
                  fill="none"
                  stroke={look.ink}
                  strokeWidth={0.6}
                  opacity={0.5}
                />
              ))
            )}
          </g>
        </g>
      );
    }),
  );
}

function Centre({ look }: { look: Look }) {
  const late = { "--i": 22 } as React.CSSProperties;
  if (look.centre === "swirl") {
    return (
      <g className="petal" style={late} fill="none" stroke={look.ink} strokeWidth={1.1} strokeLinecap="round">
        <path d="M-9 3C-11-7 1-13 8-6C13 0 8 9 0 8C-6 7-7-1-2-4C2-6 6-2 4 2" />
        <path d="M-13 7C-8 15 7 15 13 5" opacity={0.7} />
      </g>
    );
  }
  if (look.centre === "lily") {
    return (
      <g className="petal" style={late} fill="none" strokeLinecap="round">
        <circle r={5} fill="#b9c09c" />
        {[-68, -40, -14, 16, 42, 70].map((a, i) => {
          const len = 40 + scatter(i, 19) * 9;
          return (
            <g key={a} transform={`rotate(${a})`}>
              <path d={`M0 0Q${a / 9} ${n(-len / 2)} 0 ${n(-len)}`} stroke="#7f8a62" strokeWidth={1.3} />
              <ellipse cy={n(-len)} rx={4.6} ry={1.9} fill="#8a4a35" transform={`rotate(${a / 4} 0 ${n(-len)})`} />
            </g>
          );
        })}
      </g>
    );
  }
  if (look.centre === "stamens") {
    return (
      <g className="petal" style={late}>
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const len = 13 + scatter(i, 11) * 8;
          const x = n(Math.cos(a) * len);
          const y = n(Math.sin(a) * len);
          return (
            <g key={i}>
              <path d={`M0 0L${x} ${y}`} stroke="#8d7a4e" strokeWidth={0.7} />
              <circle cx={x} cy={y} r={1.9} fill="#c59a4c" stroke="#73574c" strokeWidth={0.5} />
            </g>
          );
        })}
        <circle r={6.5} fill="#929b80" stroke="#5e6650" strokeWidth={0.9} />
      </g>
    );
  }
  return (
    <g className="petal" style={late}>
      <circle r={5.5} fill="#7d5a3f" />
      {Array.from({ length: 9 }, (_, i) => (
        <circle
          key={i}
          cx={n(Math.cos(i * 0.7) * 9)}
          cy={n(Math.sin(i * 0.7) * 9)}
          r={1.3}
          fill="#6b4a38"
        />
      ))}
    </g>
  );
}

function Leaf({ x, y, turn, size, look }: { x: number; y: number; turn: number; size: number; look: Look }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <g className="leaf">
        <path d="M0 0C-17-14-18-42 1-64C19-42 17-14 0 0Z" fill={look.leaf} transform="translate(1.6 1)" />
        <path d="M0 0C-17-14-18-42 1-64C19-42 17-14 0 0Z" fill="none" stroke={look.stem} strokeWidth={1.1} />
        <path
          d="M0 0Q2-30 1-60M0-16L-9-26M1-16L10-27M0-30L-9-40M1-30L10-41M1-43L-6-50M1-43L8-51"
          fill="none"
          stroke={look.stem}
          strokeWidth={0.7}
        />
      </g>
    </g>
  );
}

/** A side stem with a closed bud. */
function LilyBud() {
  return (
    <g className="leaf" strokeLinejoin="round">
      <path d="M97 196C112 186 128 176 138 158" fill="none" stroke="#6f7a5c" strokeWidth={2.4} />
      <g transform="translate(138 160) rotate(24)" stroke="#7d4549">
        <path d="M0 0C-13-12-12-38 1-54C13-38 13-12 0 0Z" fill="#edc7c4" strokeWidth={1.05} />
        <path d="M-1-1C-6-18-4-38 1-53M2-1C7-16 7-34 1-53" fill="none" strokeWidth={0.7} opacity={0.7} />
        <path d="M0 1C-8-3-9-10-7-16C-3-12 3-12 7-16C9-9 7-3 0 1Z" fill="#a3ab8f" stroke="#6f7a5c" strokeWidth={0.9} />
      </g>
    </g>
  );
}

const orchidBlooms = [
  { x: 66, y: 168, s: 0.92, r: -8 },
  { x: 112, y: 124, s: 0.98, r: 8 },
  { x: 62, y: 88, s: 0.86, r: -12 },
  { x: 116, y: 58, s: 0.76, r: 10 },
];

function Orchid() {
  const ink = "#74465a";
  return (
    <>
      <path
        className="stem"
        pathLength={1}
        d="M100 372C104 300 92 236 90 180C88 120 82 62 112 28C126 12 146 8 160 18"
        fill="none"
        stroke="#7b7f5c"
        strokeWidth={2.8}
        strokeLinecap="round"
      />
      <g className="leaf" stroke="#5f6a4c" strokeWidth={1.1}>
        <path d="M100 376C70 372 28 346 14 306C52 312 92 336 100 376Z" fill="#94a07e" />
        <path d="M100 376C76 356 46 330 14 306" fill="none" strokeWidth={0.7} />
        <path d="M100 376C108 332 146 308 190 312C176 350 136 374 100 376Z" fill="#a3ab8f" />
        <path d="M100 376C126 348 156 328 190 312" fill="none" strokeWidth={0.7} />
        <path d="M98 372C94 382 90 388 82 394M101 374C102 384 106 390 114 394" fill="none" strokeWidth={1.8} />
      </g>
      <g className="leaf" stroke={ink} strokeWidth={0.9} fill="#cfa3b1">
        <ellipse cx={139} cy={18} rx={7} ry={9.5} transform="rotate(20 139 18)" />
        <ellipse cx={161} cy={24} rx={5} ry={7} />
      </g>
      {orchidBlooms.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.r}) scale(${b.s})`}>
          <g className="petal" style={{ "--i": i * 5 } as React.CSSProperties} stroke={ink} strokeWidth={1.05} strokeLinejoin="round">
            {[0, 128, 232].map((a) => (
              <g key={a} transform={`rotate(${a})`}>
                <path d={petalPath(36, 22, 0.05)} fill="#e3c3cb" />
                <path d="M0-8L0-31M-3-9L-5-25M3-9L5-25" strokeWidth={0.55} opacity={0.5} />
              </g>
            ))}
            {[-1, 1].map((side) => (
              <g key={side} transform={`scale(${side} 1)`}>
                <path d="M0 0C6-20 22-32 35-25C47-17 43 4 30 9C18 13 6 8 0 0Z" fill="#edd4d8" />
                <path d="M4-1C14-12 24-17 33-15C38-8 32 2 25 4C16 6 9 4 4-1Z" fill="#c98ea1" stroke="none" opacity={0.32} />
                <path d="M5-3Q18-16 33-20M6-1Q22-8 39-9M6 1Q20 2 34 2" fill="none" strokeWidth={0.55} opacity={0.5} />
              </g>
            ))}
            <path d="M0 2C-10 2-13 11-7 14C-9 20-4 26 0 28C4 26 9 20 7 14C13 11 10 2 0 2Z" fill="#9c4a62" />
            <path d="M-3 9L-3 15M0 8L0 18M3 9L3 15" stroke="#edd4d8" strokeWidth={0.7} />
            <ellipse cy={-1} rx={4} ry={5} fill="#f6ead0" />
          </g>
        </g>
      ))}
    </>
  );
}

export default function FlowerDrawing({
  kind,
  bloomed,
  className = "",
}: {
  kind: FlowerKind;
  bloomed: boolean;
  className?: string;
}) {
  if (kind === "orchid") {
    return (
      <svg
        viewBox="0 0 200 400"
        aria-hidden="true"
        className={`flower-svg overflow-visible ${bloomed ? "bloomed" : ""} ${className}`}
      >
        <Orchid />
      </svg>
    );
  }

  const look = looks[kind];
  const stem = "M100 96C106 160 88 222 97 290C100 326 104 350 101 392";
  return (
    <svg
      viewBox="0 0 200 400"
      aria-hidden="true"
      className={`flower-svg overflow-visible ${bloomed ? "bloomed" : ""} ${className}`}
    >
      <path className="stem" pathLength={1} d={stem} fill="none" stroke={look.stem} strokeWidth={kind === "pressed" ? 2 : 3.4} strokeLinecap="round" />
      {look.thorns && (
        <g className="leaf" fill="#4a3035">
          <path d="M103 176L115 167L101 187Z" />
          <path d="M96 208L83 201L94 219Z" />
          <path d="M94 246L107 237L94 257Z" />
          <path d="M98 300L85 293L98 311Z" />
          <path d="M101 334L114 326L103 345Z" />
        </g>
      )}
      <Leaf x={95} y={236} turn={-62} size={kind === "pressed" ? 0.7 : 1.05} look={look} />
      <Leaf x={96} y={278} turn={58} size={kind === "pressed" ? 0.62 : 0.95} look={look} />
      {kind === "lily" && <LilyBud />}
      <g transform={`translate(100 92) scale(1 ${look.squash})`}>
        <Petals look={look} />
        <Centre look={look} />
      </g>
    </svg>
  );
}
