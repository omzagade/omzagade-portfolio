import { useState } from "react";

const rows = ["A", "B", "C", "D", "E", "F"];
const cols = Array.from({ length: 10 }, (_, i) => i + 1);
const taken = new Set(["A2", "A3", "B7", "B8", "C4", "C8", "D1", "D2", "E9", "E10", "F5", "F6"]);

/** A working seat picker. Click seats to select them. */
export default function BookingVisual() {
  const [selected, setSelected] = useState(["D5", "D6"]);

  const toggle = (id) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id].sort()));

  return (
    <div className="w-full max-w-[28rem]">
      {/* screen */}
      <svg viewBox="0 0 400 54" className="w-full" aria-hidden="true">
        <defs>
          <linearGradient id="bk-screen" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#7ea6ff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#7ea6ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M20 46 Q200 -2 380 46 L380 54 Q200 8 20 54 Z" fill="url(#bk-screen)" />
        <path d="M20 46 Q200 -2 380 46" fill="none" stroke="#cfe0ff" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <p className="mb-5 text-center text-xs text-mist">Screen</p>

      <div className="space-y-2" role="group" aria-label="Seat map">
        {rows.map((r) => (
          <div key={r} className="flex items-center justify-center gap-1.5 sm:gap-2">
            <span className="w-4 text-center text-[0.7rem] text-mist" aria-hidden="true">{r}</span>
            {cols.map((c) => {
              const id = `${r}${c}`;
              const isTaken = taken.has(id);
              const isSel = selected.includes(id);
              return (
                <span key={id} className={c === 5 ? "mr-2 sm:mr-4" : ""}>
                  <button
                    type="button"
                    disabled={isTaken}
                    aria-pressed={isSel}
                    aria-label={`Seat ${id}${isTaken ? ", taken" : ""}`}
                    onClick={() => toggle(id)}
                    className={`block h-5 w-5 rounded-t-md rounded-b-[3px] border transition-all duration-300 ease-[var(--ease-cine)] sm:h-6 sm:w-6 ${
                      isTaken
                        ? "cursor-not-allowed border-transparent bg-white/[0.07]"
                        : isSel
                          ? "scale-110 border-volt-soft bg-volt shadow-[0_0_14px_rgba(61,123,255,0.8)]"
                          : "border-white/25 bg-transparent hover:border-volt-soft hover:bg-volt/30"
                    }`}
                  />
                </span>
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 text-xs text-mist">
        <ul className="flex items-center gap-4">
          <li className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm border border-white/25" />Available</li>
          <li className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-volt" />Selected</li>
          <li className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-white/10" />Taken</li>
        </ul>
        <p aria-live="polite" className="whitespace-nowrap rounded-full bg-white/[0.06] px-3 py-1 text-silver">
          {selected.length ? `${selected.length} selected: ${selected.join(", ")}` : "Pick your seats"}
        </p>
      </div>
    </div>
  );
}
