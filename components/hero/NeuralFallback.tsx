import { cn } from "@/lib/utils";

/**
 * The non-WebGL neural core.
 *
 * Shown on phones, on low-power devices, under reduced motion and if the
 * canvas ever fails to mount. It is built from the same vocabulary as the 3D
 * scene — node lattice, connections, nucleus — so the page never looks like it
 * is missing something.
 *
 * The layout is computed once at module scope from a golden-angle spiral, so
 * the server and the client draw byte-identical markup.
 */

const NODE_COUNT = 26;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

type Node = { x: number; y: number; r: number; depth: number };

/**
 * Rounded on the way out. React serialises a float differently on the server
 * and in the browser at full precision (…639766 against …6397655), and every
 * one of those is a hydration mismatch on an attribute.
 */
const round = (n: number) => Math.round(n * 1000) / 1000;

const nodes: Node[] = Array.from({ length: NODE_COUNT }, (_, i) => {
  const t = (i + 0.5) / NODE_COUNT;
  const radius = Math.sqrt(t) * 168;
  const angle = i * GOLDEN_ANGLE;
  // Squashed vertically so the ring reads as a sphere seen slightly from above.
  return {
    x: round(200 + Math.cos(angle) * radius),
    y: round(200 + Math.sin(angle) * radius * 0.86),
    r: round(2.4 + (1 - t) * 2.6),
    depth: round(t),
  };
});

/** Connect each node to the nearest few — enough structure to read as a mesh. */
const links: [Node, Node, number][] = [];
nodes.forEach((a, i) => {
  const neighbours = nodes
    .map((b, j) => ({ b, j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
    .filter((n) => n.j !== i)
    .sort((m, n) => m.d - n.d)
    .slice(0, 3);
  neighbours.forEach(({ b, j, d }) => {
    if (j > i) links.push([a, b, round(d)]);
  });
});

export function NeuralFallback({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={cn("h-full w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="nf-line" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
        <radialGradient id="nf-core" cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#a9c4ff" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#7c3aed" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.06" />
        </radialGradient>
        <radialGradient id="nf-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#dbe6ff" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="200" r="190" fill="url(#nf-halo)" />

      <g className="origin-center [animation:nf-spin_58s_linear_infinite]">
        <g stroke="url(#nf-line)" fill="none" strokeLinecap="round">
          {links.map(([a, b, d], i) => (
            <line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              strokeWidth={0.9}
              strokeOpacity={round(Math.max(0.08, 0.4 - d / 420))}
            />
          ))}
        </g>

        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill="url(#nf-line)"
            opacity={round(0.9 - n.depth * 0.45)}
            style={{
              animation: `nf-pulse 4.6s ease-in-out ${(i % 7) * 0.42}s infinite`,
              transformBox: "fill-box",
              transformOrigin: "center",
            }}
          />
        ))}
      </g>

      <circle cx="200" cy="200" r="46" fill="url(#nf-core)" />
      <circle
        cx="200"
        cy="200"
        r="46"
        fill="none"
        stroke="url(#nf-line)"
        strokeOpacity="0.35"
        strokeWidth="0.9"
      />
    </svg>
  );
}
