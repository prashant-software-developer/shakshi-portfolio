// Abstract line illustrations. One drawing language across the site:
// thin grey strokes, white fills and brand blue for the one thing that matters
// in each drawing. The dotted backdrop comes from the panel (`.dots` in
// globals.css), so every panel is dotted edge to edge.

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
      data-art={id}
    >
      {children}
    </svg>
  );
}

function Doc({
  x,
  y,
  w = 64,
  h = 84,
  lines = 4,
  accent = -1,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  lines?: number;
  accent?: number;
}) {
  const lens = [0.7, 0.85, 0.55, 0.75, 0.6, 0.8, 0.65, 0.5];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill={W} stroke={G} {...sw} />
      {Array.from({ length: lines }, (_, i) =>
        i === accent ? (
          <rect
            key={i}
            x={x + 10}
            y={y + 15 + i * 13}
            width={(w - 20) * lens[i % lens.length]}
            height={5}
            rx={1}
            fill={B}
          />
        ) : (
          <path
            key={i}
            d={`M${x + 10} ${y + 17.5 + i * 13}h${(w - 20) * lens[i % lens.length]}`}
            stroke={G}
            {...sw}
          />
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
  [8, 22],
  [24, 6],
  [40, 30],
  [58, 12],
  [72, 40],
  [18, 50],
  [46, 58],
  [66, 70],
  [30, 78],
  [84, 20],
  [90, 60],
  [10, 88],
  [54, 92],
  [78, 96],
  [38, 44],
  [96, 84],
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
      <path
        d={`M${x + 12} ${y + 15}h${w * 0.55}M${x + 12} ${y + 26}h${w * 0.35}`}
        stroke={filled ? W : G}
        strokeWidth={filled ? 2 : 1.25}
      />
    </g>
  );
}

function Grid({
  x,
  y,
  cols,
  rows,
  size,
  gap,
  on,
}: {
  x: number;
  y: number;
  cols: number;
  rows: number;
  size: number;
  gap: number;
  on: (i: number) => boolean;
}) {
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
      <path
        d={`M${x + 14} ${y + 36}l7 5-7 5`}
        fill="none"
        stroke={B}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
    <Svg
      id="hero"
      w={1040}
      h={380}
      label="Abstract pipeline: context feeds a model, an agent acts in a terminal, and tests check the result"
    >
      {/* baseline with ticks */}
      <path d="M96 318H944" stroke={G} {...sw} />
      {[160, 400, 650, 880].map((x, i) => (
        <rect
          key={x}
          x={x - 4}
          y={314}
          width={8}
          height={8}
          fill={i === 3 ? B : W}
          stroke={i === 3 ? B : G}
          {...sw}
        />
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
            <path
              d={`M${400 + 24 * Math.cos(r)} ${164 + 24 * Math.sin(r)}L${400 + 92 * Math.cos(r)} ${164 + 92 * Math.sin(r)}`}
              stroke={G}
              {...sw}
            />
            <circle
              cx={400 + 92 * Math.cos(r)}
              cy={164 + 92 * Math.sin(r)}
              r={6}
              fill={a === 290 ? B : W}
              stroke={a === 290 ? B : G}
              {...sw}
            />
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
      <g
        fontFamily="ui-monospace, Menlo, monospace"
        fontSize="12"
        fill={L}
        letterSpacing="1"
        textAnchor="middle"
        className="max-sm:hidden"
      >
        <text x={164} y={350}>
          01 · CONTEXT
        </text>
        <text x={400} y={350}>
          02 · MODEL
        </text>
        <text x={651} y={350}>
          03 · AGENT
        </text>
        <text x={879} y={350}>
          04 · TESTS
        </text>
      </g>
    </Svg>
  );
}

/* ─────────────────────── Capabilities ─────────────────────── */

function ArtLLM() {
  return (
    <Svg
      id="llm"
      w={400}
      h={220}
      label="Documents become searchable points, and the relevant ones answer a question"
    >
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
            <rect
              x={x - 11}
              y={y - 11}
              width={22}
              height={22}
              rx={5}
              fill={W}
              stroke={i === 1 ? B : G}
              {...sw}
            />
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
// All project drawings share a 400 × 300 frame with the content centred.

function ArtSuite() {
  return (
    <Svg id="suite" w={400} h={300} label="Stacked terminal windows beside a grid of task results">
      <Terminal x={38} y={52} w={190} h={140} lines={3} />
      <Terminal x={62} y={88} w={190} h={150} lines={4} />
      <Dash d="M262 163H284" flow />
      <Grid x={292} y={92} cols={3} rows={5} size={20} gap={8} on={(i) => i !== 4 && i !== 11} />
    </Svg>
  );
}

function Globe({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={W} stroke={G} {...sw} />
      <ellipse cx={cx} cy={cy} rx={r * 0.45} ry={r} fill="none" stroke={G} {...sw} />
      <path d={`M${cx - r} ${cy}h${r * 2}`} stroke={G} {...sw} />
    </g>
  );
}

function ArtSupport() {
  return (
    <Svg
      id="support"
      w={400}
      h={300}
      label="A website and files become knowledge that answers customers, with sources"
    >
      <Globe cx={78} cy={78} r={20} />
      <Doc x={40} y={118} w={66} h={86} lines={5} />
      <Doc x={54} y={106} w={66} h={86} lines={5} accent={2} />
      <Dash d="M134 150H152" />
      <Cloud x={160} y={104} s={0.9} />
      <Dash d="M256 150H270" flow />
      <Bubble x={278} y={92} w={92} h={44} filled={false} />
      <Bubble x={278} y={152} w={92} h={44} filled />
      <rect x={278} y={214} width={40} height={14} rx={7} fill={W} stroke={B} {...sw} />
      <rect x={324} y={214} width={30} height={14} rx={7} fill={W} stroke={G} {...sw} />
    </Svg>
  );
}

function ArtMusic() {
  const bars = [18, 34, 52, 28, 64, 44, 76, 38, 58, 26, 42];
  return (
    <Svg id="music" w={400} h={300} label="A record player, a waveform, a progress bar and a playlist">
      <circle cx={124} cy={152} r={82} fill={W} stroke={G} {...sw} />
      {[64, 46, 30].map((r) => (
        <circle
          key={r}
          cx={124}
          cy={152}
          r={r}
          fill="none"
          stroke={G}
          strokeDasharray={r === 46 ? "3 5" : undefined}
          {...sw}
        />
      ))}
      <circle cx={124} cy={152} r={13} fill={B} />
      <circle cx={124} cy={152} r={3} fill={W} />
      <path d="M206 64L170 116" stroke={G} strokeWidth={2} strokeLinecap="round" />
      <circle cx={206} cy={64} r={7} fill={W} stroke={G} {...sw} />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={238 + i * 12}
          y={118 - h / 2}
          width={6}
          height={h}
          rx={3}
          fill={i >= 3 && i <= 6 ? B : W}
          stroke={i >= 3 && i <= 6 ? B : G}
          {...sw}
        />
      ))}
      <path d="M238 182H364" stroke={G} {...sw} />
      <path d="M238 182H292" stroke={B} strokeWidth={2.5} />
      <circle cx={292} cy={182} r={5} fill={W} stroke={B} strokeWidth={2} />
      {[204, 226].map((y, i) => (
        <g key={y}>
          <rect
            x={238}
            y={y}
            width={14}
            height={14}
            rx={3}
            fill={i === 0 ? B : W}
            stroke={i === 0 ? B : G}
            {...sw}
          />
          <path d={`M262 ${y + 7}h${i === 0 ? 86 : 64}`} stroke={G} {...sw} />
        </g>
      ))}
    </Svg>
  );
}

function ArtBoard() {
  const cols = [
    { x: 36, cards: [46, 34, 40] },
    { x: 126, cards: [34, 46] },
    { x: 216, cards: [40, 34, 34] },
  ];
  return (
    <Svg id="board" w={400} h={300} label="A task board with sign-in, file uploads and roles">
      {cols.map((c, ci) => {
        let y = 80;
        return (
          <g key={c.x}>
            <path d={`M${c.x} 64h34`} stroke={G} {...sw} />
            <circle cx={c.x + 74} cy={64} r={4} fill={W} stroke={G} {...sw} />
            {c.cards.map((h, i) => {
              const hot = ci === 1 && i === 0;
              const top = y;
              y += h + 10;
              return (
                <g key={i}>
                  <rect
                    x={c.x}
                    y={top}
                    width={80}
                    height={h}
                    rx={6}
                    fill={hot ? B : W}
                    stroke={hot ? B : G}
                    {...sw}
                  />
                  <path
                    d={`M${c.x + 10} ${top + 13}h${i % 2 ? 30 : 42}`}
                    stroke={hot ? W : G}
                    strokeWidth={hot ? 2 : 1.25}
                  />
                  <circle
                    cx={c.x + 68}
                    cy={top + h - 11}
                    r={4.5}
                    fill={hot ? W : "#eef0f4"}
                    stroke={hot ? W : G}
                    {...sw}
                  />
                </g>
              );
            })}
          </g>
        );
      })}
      {/* sign-in, uploads, roles */}
      {[64, 124, 184].map((y) => (
        <rect key={y} x={318} y={y} width={46} height={46} rx={12} fill={W} stroke={G} {...sw} />
      ))}
      <path d="M334 84v-5a7 7 0 0 1 14 0v5" fill="none" stroke={B} strokeWidth={1.6} />
      <rect x={330} y={84} width={22} height={16} rx={3} fill={B} />
      <path d="M333 136h11l5 5v13h-16z" fill={W} stroke={G} {...sw} />
      <path d="M341 151v-9M337 146l4-4 4 4" fill="none" stroke={B} strokeWidth={1.6} />
      <circle cx={341} cy={200} r={5} fill={W} stroke={G} {...sw} />
      <path d="M332 216c1.5-5 5-7 9-7s7.5 2 9 7" fill="none" stroke={G} {...sw} />
      <circle cx={350} cy={196} r={4} fill={B} />
    </Svg>
  );
}

export const projectArt = { suite: ArtSuite, support: ArtSupport, music: ArtMusic, board: ArtBoard } as const;

/* ───────────────────────── Blog posts ───────────────────────── */

function ArtChecklist() {
  const rows = [80, 110, 140, 170, 200];
  return (
    <Svg id="checklist" w={400} h={300} label="A task instruction next to a review checklist">
      <Doc x={64} y={66} w={116} h={160} lines={6} accent={2} />
      {rows.map((y, i) => {
        const last = i === rows.length - 1;
        return (
          <g key={y}>
            <rect
              x={214}
              y={y}
              width={18}
              height={18}
              rx={4}
              fill={last ? B : W}
              stroke={last ? B : G}
              {...sw}
            />
            <path d={`M218 ${y + 9}l3.5 3.5 6.5-7`} fill="none" stroke={last ? W : B} strokeWidth={1.8} />
            <path d={`M244 ${y + 9}h${[86, 70, 96, 64, 80][i]}`} stroke={G} {...sw} />
          </g>
        );
      })}
    </Svg>
  );
}

function ArtCite() {
  return (
    <Svg
      id="cite"
      w={400}
      h={300}
      label="A magnifier over the right passage of a document, and an answer with its source"
    >
      <Doc x={58} y={64} w={120} h={164} lines={7} accent={3} />
      <circle cx={150} cy={122} r={38} fill={W} fillOpacity={0.92} stroke={G} {...sw} />
      <path d="M128 120h40" stroke={B} strokeWidth={5} strokeLinecap="round" />
      <path d="M177 149l20 20" stroke={G} strokeWidth={4} strokeLinecap="round" />
      <Dash d="M204 150H230" flow />
      <Bubble x={238} y={112} w={110} h={48} filled />
      <rect x={238} y={180} width={78} height={18} rx={9} fill={W} stroke={B} {...sw} />
      <path d="M248 185h6l3 3v6h-9z" fill="none" stroke={B} strokeWidth={1.2} />
      <path d="M262 189h44" stroke={G} {...sw} />
    </Svg>
  );
}

function ArtRubric() {
  const code = [
    [70, 70],
    [84, 92],
    [98, 60],
    [98, 78],
    [84, 40],
    [70, 30],
  ];
  const scores = [4, 5, 3, 4];
  return (
    <Svg id="rubric" w={400} h={300} label="Model-written code next to a rubric with scores">
      <rect x={44} y={70} width={176} height={160} rx={8} fill={W} stroke={G} {...sw} />
      <path d="M44 90h176" stroke={G} {...sw} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={56 + i * 9} cy={80} r={2.4} fill={G} />
      ))}
      <path d="M198 76l7 4-7 4z" fill={B} />
      {code.map(([x, w], i) => (
        <path
          key={i}
          d={`M${x} ${110 + i * 18}h${w}`}
          stroke={i === 2 ? B : G}
          strokeWidth={i === 2 ? 2.5 : 1.25}
        />
      ))}
      {scores.map((n, r) => (
        <g key={r}>
          <path d={`M250 ${92 + r * 36}h40`} stroke={G} {...sw} />
          {[0, 1, 2, 3, 4].map((d) => (
            <circle
              key={d}
              cx={256 + d * 18}
              cy={106 + r * 36}
              r={5}
              fill={d < n ? B : W}
              stroke={d < n ? B : G}
              {...sw}
            />
          ))}
        </g>
      ))}
    </Svg>
  );
}

export const postArtBySlug = { checklist: ArtChecklist, cite: ArtCite, rubric: ArtRubric } as const;

/** Dotted panel that keeps a drawing inside fixed padding at any size. */
export function ArtPanel({
  children,
  className = "",
  inset = "inset-8 md:inset-10",
  innerClassName = "",
}: {
  children: ReactNode;
  className?: string;
  inset?: string;
  innerClassName?: string;
}) {
  return (
    <div className={`dots relative overflow-hidden ${className}`}>
      <div className={`absolute ${inset} ${innerClassName}`}>{children}</div>
    </div>
  );
}

/* ───────────────────────── Experience ───────────────────────── */

const glyph = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true } as const;

export const roleGlyph = {
  team: () => (
    <svg {...glyph}>
      <circle cx="12" cy="5.5" r="2.5" stroke={B} strokeWidth="1.5" />
      <circle cx="5" cy="17.5" r="2.5" stroke={G} strokeWidth="1.5" />
      <circle cx="19" cy="17.5" r="2.5" stroke={G} strokeWidth="1.5" />
      <path d="M10.6 7.7 6.3 15.3M13.4 7.7l4.3 7.6M7.5 17.5h9" stroke={G} strokeWidth="1.5" />
    </svg>
  ),
  terminal: () => (
    <svg {...glyph}>
      <rect x="2.75" y="4.75" width="18.5" height="14.5" rx="2.5" stroke={G} strokeWidth="1.5" />
      <path d="m7 10 3 2.5L7 15" stroke={B} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.5 15H17" stroke={G} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  code: () => (
    <svg {...glyph}>
      <path
        d="M8 5C5.5 5 5.5 6.5 5.5 8.5S4 12 3 12c1 0 2.5.5 2.5 3.5S5.5 19 8 19M16 5c2.5 0 2.5 1.5 2.5 3.5S20 12 21 12c-1 0-2.5.5-2.5 3.5S18.5 19 16 19"
        stroke={G}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.25" fill={B} />
    </svg>
  ),
} as const;
