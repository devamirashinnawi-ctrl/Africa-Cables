/**
 * Technical cable cross-sections drawn in SVG — one per product family.
 * Pure markup (server-safe). Rotates gently when its parent `.group` is hovered.
 */

export type CableKind = "lv" | "mv" | "armoured" | "control" | "building" | "overhead";

const C = 60; // centre of the 120×120 viewBox
const COPPER = "url(#cs-copper)";

/** Concentric packing of round strands: 1, 6, 12, 18… */
function Strands({ cx, cy, r, rings, fill = COPPER }: { cx: number; cy: number; r: number; rings: number; fill?: string }) {
  const out = [<circle key="c" cx={cx} cy={cy} r={r} fill={fill} stroke="#7a3d17" strokeWidth={r * 0.12} />];
  for (let ring = 1; ring <= rings; ring++) {
    const count = ring * 6;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.2;
      out.push(
        <circle
          key={`${ring}-${i}`}
          cx={cx + Math.cos(a) * r * 2 * ring}
          cy={cy + Math.sin(a) * r * 2 * ring}
          r={r}
          fill={fill}
          stroke="#7a3d17"
          strokeWidth={r * 0.12}
        />,
      );
    }
  }
  return <g>{out}</g>;
}

function Core({ x, y, ins, color, strandR, rings }: { x: number; y: number; ins: number; color: string; strandR: number; rings: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={ins} fill={color} />
      <circle cx={x} cy={y} r={ins} fill="url(#cs-gloss)" />
      <Strands cx={x} cy={y} r={strandR} rings={rings} />
    </g>
  );
}

function ring(count: number, radius: number) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 - Math.PI / 2;
    return [C + Math.cos(a) * radius, C + Math.sin(a) * radius] as const;
  });
}

const SHEATH = "#8c1c1c";

export default function CableSection({ kind, className = "" }: { kind: CableKind; className?: string }) {
  let body: React.ReactNode;

  switch (kind) {
    case "lv": {
      const colors = ["#7a4325", "#1d1d20", "#8e9196", "#2d4f8a"];
      body = (
        <>
          <circle cx={C} cy={C} r={56} fill={SHEATH} />
          <circle cx={C} cy={C} r={49} fill="#1a1a1c" />
          {ring(4, 21).map(([x, y], i) => (
            <Core key={i} x={x} y={y} ins={18} color={colors[i]} strandR={3.4} rings={1} />
          ))}
        </>
      );
      break;
    }
    case "mv":
      body = (
        <>
          <circle cx={C} cy={C} r={56} fill={SHEATH} />
          <circle cx={C} cy={C} r={48} fill="url(#cs-steel)" />
          <circle cx={C} cy={C} r={45} fill="#141416" />
          <circle cx={C} cy={C} r={42} fill="#ece7dc" />
          <circle cx={C} cy={C} r={42} fill="url(#cs-gloss)" />
          <circle cx={C} cy={C} r={23} fill="#141416" />
          <Strands cx={C} cy={C} r={4} rings={2} />
        </>
      );
      break;
    case "armoured":
      body = (
        <>
          <circle cx={C} cy={C} r={56} fill={SHEATH} />
          <circle cx={C} cy={C} r={51} fill="#2a2a2c" />
          {ring(30, 46.5).map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={4.6} fill="url(#cs-steel)" stroke="#6b7078" strokeWidth={0.5} />
          ))}
          <circle cx={C} cy={C} r={41} fill="#1a1a1c" />
          {ring(3, 18).map(([x, y], i) => (
            <Core key={i} x={x} y={y} ins={16.5} color={["#7a4325", "#1d1d20", "#8e9196"][i]} strandR={3.1} rings={1} />
          ))}
        </>
      );
      break;
    case "control":
      body = (
        <>
          <circle cx={C} cy={C} r={56} fill={SHEATH} />
          <circle cx={C} cy={C} r={49} fill="#1a1a1c" />
          <Core x={C} y={C} ins={13} color="#e9e4da" strandR={2.6} rings={1} />
          {ring(6, 27).map(([x, y], i) => (
            <Core key={i} x={x} y={y} ins={13} color="#e9e4da" strandR={2.6} rings={1} />
          ))}
        </>
      );
      break;
    case "building":
      body = (
        <>
          <circle cx={C} cy={C} r={40} fill={SHEATH} />
          <circle cx={C} cy={C} r={40} fill="url(#cs-gloss)" />
          <Strands cx={C} cy={C} r={8.6} rings={1} />
        </>
      );
      break;
    case "overhead":
      body = (
        <>
          <Strands cx={C} cy={C} r={7.4} rings={3} fill="url(#cs-alu)" />
          <Strands cx={C} cy={C} r={7.4} rings={1} fill="url(#cs-steel)" />
        </>
      );
      break;
  }

  return (
    <svg viewBox="0 0 120 120" aria-hidden className={className}>
      <defs>
        <radialGradient id="cs-copper" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ffd2a6" />
          <stop offset="0.45" stopColor="#e08a50" />
          <stop offset="1" stopColor="#9a4f22" />
        </radialGradient>
        <radialGradient id="cs-steel" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#c3c8ce" />
          <stop offset="1" stopColor="#7d838b" />
        </radialGradient>
        <radialGradient id="cs-alu" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#d9dce0" />
          <stop offset="1" stopColor="#9aa0a7" />
        </radialGradient>
        <radialGradient id="cs-gloss" cx="32%" cy="26%" r="75%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.25" />
        </radialGradient>
      </defs>
      <g className="origin-center transition-transform duration-[1200ms] ease-(--ease-smooth) [transform-box:view-box] group-hover:rotate-[60deg]">
        {body}
      </g>
    </svg>
  );
}
