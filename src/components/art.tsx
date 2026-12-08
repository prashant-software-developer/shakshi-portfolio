// Abstract line illustrations. One drawing language across the site:
// thin grey strokes, white fills, a dotted grid, and brand blue for the one
// thing that matters in each drawing.

import type { ReactNode } from "react";

const G = "#b3b8c4"; // stroke
const B = "#205ff3"; // brand
const L = "#9aa0ad"; // label text
const W = "#ffffff";

const sw = { strokeWidth: 1.25, vectorEffect: "non-scaling-stroke" as const };

function Svg({
  id,
  w,
  h,
  label,
  children,
  className = "",
}: {
  id: string;
  w: number;
  h: number;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={`block h-full w-full ${className}`}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id={`grid-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.9" fill="#d9dce3" />
        </pattern>
      </defs>
      <rect width={w} height={h} fill={`url(#grid-${id})`} />
      {children}
    </svg>
  );
}

function Doc({ x, y, w = 64, h = 84, lines = 4, accent = -1 }: { x: number; y: number; w?: number; h?: number; lines?: number; accent?: number }) {
  const lens = [0.7, 0.85, 0.55, 0.75, 0.6, 0.8];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill={W} stroke={G} {...sw} />
      {Array.from({ length: lines }, (_, i) =>
        i === accent ? (
          <rect key={i} x={x + 10} y={y + 15 + i * 13} width={(w - 20) * lens[i]} height={5} rx={1} fill={B} />
        ) : (
          <path key={i} d={`M${x + 10} ${y + 17.5 + i * 13}h${(w - 20) * lens[i]}`} stroke={G} {...sw} />
        ),
      )}
    </g>
  );
}

function Dash({ d, flow = false }: { d: string; flow?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={flow ? B : G}
      strokeDasharray="4 4"
      className={flow ? "flow" : undefined}
      {...sw}
    />
  );
}

const cloud = [
  [8, 22], [24, 6], [40, 30], [58, 12], [72, 40], [18, 50], [46, 58], [66, 70],
  [30, 78], [84, 20], [90, 60], [10, 88], [54, 92], [78, 96], [38, 44], [96, 84],
];
const cloudHot = new Set([2, 6, 14, 7]);

function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g>
      {cloud.map(([cx, cy], i) => (
        <circle
          key={i}
          cx={x + cx * s}
          cy={y + cy * s}
          r={cloudHot.has(i) ? 4.5 : 3}
          fill={cloudHot.has(i) ? B : W}
          stroke={cloudHot.has(i) ? B : G}
          {...sw}
        />
      ))}
    </g>
  );
}

function Bubble({ x, y, w, h, filled }: { x: number; y: number; w: number; h: number; filled: boolean }) {
  const d = `M${x + 8} ${y}h${w - 16}a8 8 0 0 1 8 8v${h - 16}a8 8 0 0 1-8 8H${x + 22}l-10 9v-9H${x + 8}a8 8 0 0 1-8-8V${y + 8}a8 8 0 0 1 8-8z`;
  return (
    <g>
      <path d={d} fill={filled ? B : W} stroke={filled ? B : G} {...sw} />
      <path d={`M${x + 12} ${y + 15}h${w * 0.55}M${x + 12} ${y + 26}h${w * 0.35}`} stroke={filled ? W : G} strokeWidth={filled ? 2 : 1.25} />
    </g>
  );
}

function Grid({ x, y, cols, rows, size, gap, on }: { x: number; y: number; cols: number; rows: number; size: number; gap: number; on: (i: number) => boolean }) {
  return (
    <g>
      {Array.from({ length: cols * rows }, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const hot = on(i);
        return (
          <rect
            key={i}
            x={x + c * (size + gap)}
            y={y + r * (size + gap)}
            width={size}
            height={size}
            rx={3}
            fill={hot ? B : W}
            stroke={hot ? B : G}
            {...sw}
          />
        );
      })}
    </g>
  );
}

function Terminal({ x, y, w, h, lines = 2 }: { x: number; y: number; w: number; h: number; lines?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={W} stroke={G} {...sw} />
      <path d={`M${x} ${y + 20}h${w}`} stroke={G} {...sw} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 12 + i * 9} cy={y + 10} r={2.4} fill={G} />
      ))}
      <path d={`M${x + 14} ${y + 36}l7 5-7 5`} fill="none" stroke={B} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x + 28} ${y + 41}h${w * 0.45}`} stroke={G} {...sw} />
      {Array.from({ length: lines }, (_, i) => (
        <path key={i} d={`M${x + 14} ${y + 60 + i * 14}h${w * (i % 2 ? 0.38 : 0.55)}`} stroke={G} {...sw} />
      ))}
      <rect x={x + 14} y={y + 56 + lines * 14} width={7} height={11} fill={B} />
    </g>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

export function HeroArt() {
  const passes = new Set([0, 1, 2, 4, 5, 6, 7, 9, 10, 11, 12, 14, 15]);
  return (
    <Svg id="hero" w={1040} h={380} label="Abstract pipeline: context feeds a model, an agent acts in a terminal, and tests check the result">
      {/* baseline with ticks */}
      <path d="M96 318H944" stroke={G} {...sw} />
      {[160, 400, 650, 880].map((x, i) => (
        <rect key={x} x={x - 4} y={314} width={8} height={8} fill={i === 3 ? B : W} stroke={i === 3 ? B : G} {...sw} />
      ))}

      {/* 01 context */}
      <Doc x={100} y={108} w={104} h={136} lines={6} />
      <Doc x={112} y={96} w={104} h={136} lines={6} />
      <Doc x={124} y={84} w={104} h={136} lines={6} accent={2} />
      <Dash d="M236 164H300" flow />

      {/* 02 model */}
      <circle cx={400} cy={164} r={92} fill={W} stroke={G} {...sw} />
      <circle cx={400} cy={164} r={60} fill="none" stroke={G} strokeDasharray="3 5" {...sw} />
      <circle cx={400} cy={164} r={24} fill={B} />
      {[20, 95, 160, 220, 290].map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <g key={a}>
            <path d={`M${400 + 24 * Math.cos(r)} ${164 + 24 * Math.sin(r)}L${400 + 92 * Math.cos(r)} ${164 + 92 * Math.sin(r)}`} stroke={G} {...sw} />
            <circle cx={400 + 92 * Math.cos(r)} cy={164 + 92 * Math.sin(r)} r={6} fill={a === 290 ? B : W} stroke={a === 290 ? B : G} {...sw} />
          </g>
        );
      })}
      <Dash d="M500 164H560" flow />

      {/* 03 agent */}
      <Terminal x={568} y={96} w={166} h={136} lines={3} />
      <Dash d="M742 164H800" flow />

      {/* 04 tests */}
      <Grid x={812} y={96} cols={4} rows={4} size={26} gap={10} on={(i) => passes.has(i)} />

      {/* labels */}
      <g fontFamily="ui-monospace, Menlo, monospace" fontSize="12" fill={L} letterSpacing="1" textAnchor="middle" className="max-sm:hidden">
        <text x={164} y={350}>01 · CONTEXT</text>
        <text x={400} y={350}>02 · MODEL</text>
        <text x={651} y={350}>03 · AGENT</text>
        <text x={879} y={350}>04 · TESTS</text>
      </g>
    </Svg>
  );
}

/* ─────────────────────── Capabilities ─────────────────────── */

function ArtLLM() {
  return (
    <Svg id="llm" w={400} h={220} label="Documents become searchable points, and the relevant ones answer a question">
      <Doc x={54} y={70} />
      <Doc x={66} y={58} accent={1} />
      <Dash d="M140 100H164" />
      <Cloud x={172} y={56} s={0.95} />
      <Dash d="M276 100H292" flow />
      <Bubble x={298} y={76} w={68} h={48} filled />
    </Svg>
  );
}

function ArtAgents() {
  const nodes = [0, 72, 144, 216, 288];
  return (
    <Svg id="agents" w={400} h={220} label="A central agent connected to the tools it calls">
      <circle cx={200} cy={110} r={74} fill="none" stroke={G} strokeDasharray="3 5" {...sw} />
      {nodes.map((a, i) => {
        const r = ((a - 90) * Math.PI) / 180;
        const x = 200 + 74 * Math.cos(r);
        const y = 110 + 74 * Math.sin(r);
        return (
          <g key={a}>
            <path d={`M200 110L${x} ${y}`} stroke={i === 1 ? B : G} {...sw} />
            <rect x={x - 11} y={y - 11} width={22} height={22} rx={5} fill={W} stroke={i === 1 ? B : G} {...sw} />
            {i === 1 && <circle cx={x} cy={y} r={4} fill={B} />}
          </g>
        );
      })}
      <rect x={180} y={90} width={40} height={40} rx={8} fill={B} />
      <path d="M192 110h16M200 102v16" stroke={W} strokeWidth={2} />
    </Svg>
  );
}

function ArtEval() {
  const on = (i: number) => ![3, 9, 14, 20, 27, 30].includes(i);
  return (
    <Svg id="eval" w={400} h={220} label="A grid of test results, most passing, with an overall score bar">
      <Grid x={100} y={46} cols={8} rows={4} size={18} gap={8} on={on} />
      <path d="M100 182H300" stroke={G} {...sw} />
      <path d="M100 182H270" stroke={B} strokeWidth={3} />
      <circle cx={270} cy={182} r={6} fill={W} stroke={B} strokeWidth={2} />
    </Svg>
  );
}

function ArtStack() {
  const plane = (y: number) => `M200 ${y}l96 30-96 30-96-30z`;
  return (
    <Svg id="stack" w={400} h={220} label="Three stacked layers: interface, API and data">
      <path d="M104 74v80M296 74v80M200 104v80" stroke={G} strokeDasharray="3 4" {...sw} />
      <path d={plane(124)} fill={W} stroke={G} {...sw} />
      <path d={plane(84)} fill={B} />
      <path d={plane(44)} fill={W} stroke={G} {...sw} />
      <path d="M170 74h30M180 82h40" stroke={G} {...sw} />
    </Svg>
  );
}

export const capabilityArt = { llm: ArtLLM, agents: ArtAgents, eval: ArtEval, stack: ArtStack } as const;

/* ───────────────────────── Process ───────────────────────── */

function ArtFrame() {
  return (
    <Svg id="frame" w={240} h={150} label="An instruction with one key line highlighted">
      <Doc x={82} y={24} w={76} h={102} lines={6} accent={3} />
    </Svg>
  );
}

function ArtSandbox() {
  return (
    <Svg id="sandbox" w={240} h={150} label="A sealed container">
      <path d="M120 28l46 24-46 24-46-24z" fill={W} stroke={G} {...sw} />
      <path d="M74 52v48l46 24V76z" fill={W} stroke={G} {...sw} />
      <path d="M166 52v48l-46 24V76z" fill={W} stroke={G} {...sw} />
      <path d="M120 44l16 8-16 8-16-8z" fill={B} />
      <circle cx={96} cy={90} r={2.5} fill={G} />
      <circle cx={144} cy={90} r={2.5} fill={G} />
    </Svg>
  );
}

function ArtProve() {
  return (
    <Svg id="prove" w={240} h={150} label="Tests passing next to a verified solution">
      {[38, 66, 94].map((y) => (
        <g key={y}>
          <rect x={58} y={y} width={16} height={16} rx={3} fill={W} stroke={G} {...sw} />
          <path d={`M62 ${y + 8}l3 3 6-6`} fill="none" stroke={B} strokeWidth={1.6} />
          <path d={`M84 ${y + 8}h48`} stroke={G} {...sw} />
        </g>
      ))}
      <rect x={150} y={56} width={36} height={36} rx={6} fill={B} />
      <path d="m160 74 6 6 11-12" fill="none" stroke={W} strokeWidth={2.4} />
    </Svg>
  );
}

function ArtRun() {
  const xs = [56, 88, 120, 152, 184];
  return (
    <Svg id="run" w={240} h={150} label="One agent making five attempts, two of them successful">
      <rect x={108} y={22} width={24} height={24} rx={6} fill={W} stroke={G} {...sw} />
      <path d="M115 34h10M120 29v10" stroke={B} strokeWidth={1.6} />
      {xs.map((x, i) => (
        <path
          key={`l${x}`}
          d={`M120 46C120 72 ${x} 74 ${x} 96`}
          fill="none"
          stroke={i === 1 || i === 3 ? B : G}
          strokeDasharray={i === 1 || i === 3 ? undefined : "3 4"}
          {...sw}
        />
      ))}
      {xs.map((x, i) =>
        i === 1 || i === 3 ? (
          <rect key={x} x={x - 10} y={96} width={20} height={20} rx={5} fill={B} />
        ) : (
          <rect key={x} x={x - 9} y={97} width={18} height={18} rx={4} fill={W} stroke={G} {...sw} />
        ),
      )}
    </Svg>
  );
}

export const processArt = { frame: ArtFrame, sandbox: ArtSandbox, prove: ArtProve, run: ArtRun } as const;

/* ───────────────────────── Projects ───────────────────────── */

function ArtSuite() {
  return (
    <Svg id="suite" w={480} h={320} label="Stacked terminal windows beside a grid of task results">
      <Terminal x={70} y={64} w={190} h={150} lines={3} />
      <Terminal x={94} y={100} w={190} h={150} lines={4} />
      <Dash d="M296 175H322" flow />
      <Grid x={334} y={110} cols={3} rows={4} size={20} gap={9} on={(i) => i !== 4 && i !== 10} />
    </Svg>
  );
}

function ArtSupport() {
  return (
    <Svg id="support" w={480} h={320} label="Website and files become knowledge that answers customer questions">
      <Doc x={58} y={118} w={74} h={96} lines={5} />
      <Doc x={72} y={104} w={74} h={96} lines={5} accent={2} />
      <Dash d="M158 160H184" />
      <Cloud x={192} y={110} s={1} />
      <Dash d="M300 160H318" flow />
      <Bubble x={326} y={104} w={98} h={46} filled={false} />
      <Bubble x={326} y={166} w={98} h={46} filled />
    </Svg>
  );
}

function ArtMusic() {
  const bars = [18, 34, 52, 28, 64, 44, 76, 38, 58, 26, 46, 20];
  return (
    <Svg id="music" w={480} h={320} label="A record and a sound waveform">
      <circle cx={170} cy={160} r={96} fill={W} stroke={G} {...sw} />
      {[74, 54, 34].map((r) => (
        <circle key={r} cx={170} cy={160} r={r} fill="none" stroke={G} strokeDasharray={r === 54 ? "3 5" : undefined} {...sw} />
      ))}
      <circle cx={170} cy={160} r={14} fill={B} />
      <circle cx={170} cy={160} r={3} fill={W} />
      {bars.map((h, i) => (
        <rect key={i} x={300 + i * 12} y={160 - h / 2} width={6} height={h} rx={3} fill={i >= 3 && i <= 6 ? B : W} stroke={i >= 3 && i <= 6 ? B : G} {...sw} />
      ))}
    </Svg>
  );
}

function ArtBoard() {
  const cols = [
    { x: 92, cards: [44, 30, 38] },
    { x: 196, cards: [30, 44] },
    { x: 300, cards: [38, 30, 30] },
  ];
  return (
    <Svg id="board" w={480} h={320} label="A board of task cards in three columns, protected by sign-in">
      {cols.map((c, ci) => {
        let y = 92;
        return (
          <g key={c.x}>
            <path d={`M${c.x} 78h88`} stroke={G} {...sw} />
            {c.cards.map((h, i) => {
              const el = (
                <rect key={i} x={c.x} y={y} width={88} height={h} rx={6} fill={ci === 1 && i === 0 ? B : W} stroke={ci === 1 && i === 0 ? B : G} {...sw} />
              );
              y += h + 10;
              return el;
            })}
          </g>
        );
      })}
      {/* lock */}
      <path d="M402 66v-8a10 10 0 0 1 20 0v8" fill="none" stroke={G} {...sw} />
      <rect x={396} y={66} width={32} height={26} rx={5} fill={W} stroke={B} strokeWidth={1.5} />
      <circle cx={412} cy={78} r={3} fill={B} />
    </Svg>
  );
}

export const projectArt = { suite: ArtSuite, support: ArtSupport, music: ArtMusic, board: ArtBoard } as const;
