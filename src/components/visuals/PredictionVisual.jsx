import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

const W = 560;
const H = 340;
const PAD = { l: 48, r: 20, t: 24, b: 44 };
const PW = W - PAD.l - PAD.r;
const PH = H - PAD.t - PAD.b;
const EASE = [0.22, 1, 0.36, 1];

// deterministic pseudo-random so the plot is the same on every render
const rng = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const trend = (x) => 0.14 + 0.72 * x; // illustrative regression line
const X = (x) => PAD.l + x * PW;
const Y = (y) => PAD.t + (1 - y) * PH;

/** Scatter plot with a fitted line. Move the pointer across it to read the line. */
export default function PredictionVisual() {
  const svgRef = useRef(null);
  const [x, setX] = useState(0.62);

  const points = useMemo(() => {
    const rand = rng(42);
    return Array.from({ length: 44 }, () => {
      const px = 0.03 + rand() * 0.94;
      const py = Math.min(0.97, Math.max(0.03, trend(px) + (rand() - 0.5) * 0.3));
      return { px, py };
    });
  }, []);

  const onMove = (e) => {
    const r = svgRef.current.getBoundingClientRect();
    const vx = ((e.clientX - r.left) / r.width) * W;
    setX(Math.min(1, Math.max(0, (vx - PAD.l) / PW)));
  };

  const mx = X(x);
  const my = Y(trend(x));
  const flip = x > 0.62;

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      onPointerMove={onMove}
      role="img"
      aria-label="Scatter plot of house size against price with a fitted regression line."
      className="h-auto w-full max-w-[36rem] cursor-crosshair touch-pan-y font-sans"
    >
      {/* grid + axes */}
      {[0.25, 0.5, 0.75].map((t) => (
        <line key={t} x1={PAD.l} x2={W - PAD.r} y1={Y(t)} y2={Y(t)} stroke="rgba(255,255,255,0.06)" />
      ))}
      <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke="rgba(255,255,255,0.18)" />
      <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke="rgba(255,255,255,0.18)" />
      <text x={PAD.l + PW / 2} y={H - 12} textAnchor="middle" fill="#8b929e" fontSize="11">
        House size
      </text>
      <text transform={`translate(14 ${PAD.t + PH / 2}) rotate(-90)`} textAnchor="middle" fill="#8b929e" fontSize="11">
        Price
      </text>

      {/* data */}
      {points.map((p, i) => (
        <motion.circle
          key={i}
          cx={X(p.px)}
          cy={Y(p.py)}
          r="3.6"
          fill="#c7ccd4"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.6, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.018, ease: EASE }}
          style={{ transformOrigin: `${X(p.px)}px ${Y(p.py)}px` }}
        />
      ))}

      {/* fitted line */}
      <motion.line
        x1={X(0)}
        y1={Y(trend(0))}
        x2={X(1)}
        y2={Y(trend(1))}
        stroke="#3d7bff"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, delay: 0.6, ease: EASE }}
      />

      {/* probe */}
      <line x1={mx} x2={mx} y1={PAD.t} y2={H - PAD.b} stroke="rgba(126,166,255,0.45)" strokeDasharray="3 5" />
      <circle cx={mx} cy={my} r="11" fill="rgba(61,123,255,0.2)" />
      <circle cx={mx} cy={my} r="4.5" fill="#cfe0ff" />
      <g transform={`translate(${flip ? mx - 126 : mx + 14} ${my - 34})`}>
        <rect width="112" height="26" rx="13" fill="rgba(10,12,17,0.9)" stroke="rgba(126,166,255,0.5)" />
        <text x="56" y="17" textAnchor="middle" fill="#f3f5f8" fontSize="11" fontWeight="500">
          Estimated price
        </text>
      </g>
    </svg>
  );
}
