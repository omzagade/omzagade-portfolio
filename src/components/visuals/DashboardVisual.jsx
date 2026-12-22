import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];
const genres = [
  { name: "Drama", v: 0.92 },
  { name: "Comedy", v: 0.74 },
  { name: "Documentary", v: 0.58 },
  { name: "Action", v: 0.5 },
  { name: "Thriller", v: 0.38 },
];
const viewport = { once: true, margin: "0px 0px -10% 0px" };

/** Illustrative dashboard: content-type donut, releases over time, top genres. */
export default function DashboardVisual() {
  return (
    <div className="grid w-full max-w-[34rem] grid-cols-5 gap-3 text-xs" role="img" aria-label="Dashboard preview with a movies versus TV shows chart, titles added per year, and top genres.">
      {/* Donut */}
      <div className="glass col-span-2 rounded-xl p-4">
        <p className="text-mist">Movies vs TV shows</p>
        <svg viewBox="0 0 100 100" className="mx-auto mt-3 h-28 w-28 -rotate-90">
          <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="12" />
          <motion.circle
            cx="50"
            cy="50"
            r="38"
            fill="none"
            stroke="#3d7bff"
            strokeWidth="12"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 0.68 }}
            viewport={viewport}
            transition={{ duration: 1.6, ease: EASE }}
          />
        </svg>
        <div className="mt-3 flex items-center justify-between text-silver">
          <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-volt" />Movies</span>
          <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-white/20" />TV</span>
        </div>
      </div>

      {/* Line chart */}
      <div className="glass col-span-3 rounded-xl p-4">
        <p className="text-mist">Titles added per year</p>
        <svg viewBox="0 0 220 110" className="mt-3 h-28 w-full">
          <defs>
            <linearGradient id="db-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#3d7bff" stopOpacity="0.35" />
              <stop offset="1" stopColor="#3d7bff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[25, 55, 85].map((y) => (
            <line key={y} x1="0" x2="220" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" />
          ))}
          <motion.path
            d="M0 98 C25 96 40 92 62 84 S100 62 124 52 S166 26 190 20 L220 12 L220 110 L0 110 Z"
            fill="url(#db-fill)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewport}
            transition={{ duration: 1.4, delay: 0.5 }}
          />
          <motion.path
            d="M0 98 C25 96 40 92 62 84 S100 62 124 52 S166 26 190 20 L220 12"
            fill="none"
            stroke="#7ea6ff"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={viewport}
            transition={{ duration: 1.8, ease: EASE }}
          />
        </svg>
      </div>

      {/* Genres */}
      <div className="glass col-span-5 rounded-xl p-4">
        <p className="mb-3 text-mist">Top genres</p>
        <ul className="space-y-2.5">
          {genres.map((g, i) => (
            <li key={g.name} className="flex items-center gap-3">
              <span className="w-24 shrink-0 text-silver">{g.name}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                <motion.span
                  className="block h-full origin-left rounded-full bg-gradient-to-r from-volt to-volt-soft"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: g.v }}
                  viewport={viewport}
                  transition={{ duration: 1.3, delay: 0.15 * i, ease: EASE }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
