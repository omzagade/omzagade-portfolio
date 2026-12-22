const H = 56;
const W = 150;

const nodes = [
  { x: 14, y: 20, title: "Webhook", sub: "Enquiry received", d: 0 },
  { x: 225, y: 20, title: "Gemini analysis", sub: "Classifies the enquiry", d: 0.4 },
  { x: 436, y: 20, title: "Google Sheets", sub: "Saved to the CRM", d: 0.8 },
  { x: 436, y: 130, title: "Purchase intent?", sub: "Routes sales leads", d: 1.2 },
  { x: 225, y: 130, title: "Gemini email", sub: "Personalised draft", d: 1.6 },
  { x: 14, y: 130, title: "Gmail draft", sub: "Ready to review", d: 2.0 },
];

// drawn in the direction the data travels, so the dashes flow the right way
const edges = [
  "M164 48 H225",
  "M375 48 H436",
  "M511 76 V130",
  "M436 158 H375",
  "M225 158 H164",
];

// failure paths: dashed and static
const failEdges = ["M300 186 V240", "M236 76 C190 92 190 252 225 268"];

const ARIA =
  "Workflow diagram: a webhook receives an enquiry, Gemini analyses it, it is saved to Google Sheets, purchase-intent enquiries get a Gemini-written email saved as a Gmail draft, and failed AI runs go to error handling.";

/** Same flow stacked top to bottom, so the text stays readable on phones. */
const flowOrder = [0, 1, 2, 3, 4, 5].map((i) => nodes[i]);
const VW = 250;
const VH = 52;
const VGAP = 30;
const vy = (i) => 14 + i * (VH + VGAP);
const errY = vy(6);

function VerticalWorkflow() {
  return (
    <svg
      viewBox="0 0 330 572"
      role="img"
      aria-label={ARIA}
      className="h-auto w-full max-w-[21rem] font-sans sm:hidden"
    >
      <defs>
        <linearGradient id="wfv-edge" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7ea6ff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#3d7bff" stopOpacity="0.9" />
        </linearGradient>
        <marker id="wfv-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 8 4 0 8Z" fill="#7ea6ff" />
        </marker>
      </defs>

      {flowOrder.slice(1).map((n, i) => {
        const d = `M139 ${vy(i) + VH} V${vy(i + 1)}`;
        return (
          <g key={n.title}>
            <path d={d} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" markerEnd="url(#wfv-arrow)" />
            <path d={d} fill="none" stroke="url(#wfv-edge)" strokeWidth="1.5" strokeLinecap="round" className="flow" />
          </g>
        );
      })}

      {/* failure paths loop down the right side into error handling */}
      <path
        d={`M264 ${vy(4) + 26} H292 V${errY + 36} H264`}
        fill="none"
        stroke="rgba(199,204,212,0.35)"
        strokeWidth="1.25"
        strokeDasharray="2 5"
        strokeLinecap="round"
      />
      <path
        d={`M264 ${vy(1) + 26} H308 V${errY + 44} H264`}
        fill="none"
        stroke="rgba(199,204,212,0.35)"
        strokeWidth="1.25"
        strokeDasharray="2 5"
        strokeLinecap="round"
      />

      {flowOrder.map((n, i) => (
        <g key={n.title}>
          <rect x="14" y={vy(i)} width={VW} height={VH} rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.13)" />
          <circle cx={14 + VW - 14} cy={vy(i) + 15} r="3" fill="#3d7bff" className="blink" style={{ animationDelay: `${n.d}s` }} />
          <text x="30" y={vy(i) + 23} fill="#f3f5f8" fontSize="14" fontWeight="500">
            {n.title}
          </text>
          <text x="30" y={vy(i) + 41} fill="#8b929e" fontSize="12">
            {n.sub}
          </text>
        </g>
      ))}

      <g>
        <rect x="14" y={errY} width={VW} height={VH} rx="12" fill="rgba(255,255,255,0.02)" stroke="rgba(199,204,212,0.35)" strokeDasharray="4 4" />
        <text x="30" y={errY + 23} fill="#c7ccd4" fontSize="14" fontWeight="500">
          Error handling
        </text>
        <text x="30" y={errY + 41} fill="#8b929e" fontSize="12">
          If AI processing fails
        </text>
      </g>
    </svg>
  );
}

/** The AI Business OS workflow: webhook → Gemini → Sheets CRM → intent check → Gemini email → Gmail draft. */
export default function WorkflowVisual() {
  return (
    <>
      <VerticalWorkflow />
      <HorizontalWorkflow />
    </>
  );
}

function HorizontalWorkflow() {
  return (
    <svg
      viewBox="0 0 600 316"
      role="img"
      aria-label={ARIA}
      className="hidden h-auto w-full max-w-[38rem] font-sans sm:block"
    >
      <defs>
        <linearGradient id="wf-edge" x1="0" x2="1">
          <stop offset="0" stopColor="#7ea6ff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#3d7bff" stopOpacity="0.9" />
        </linearGradient>
        <marker id="wf-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 8 4 0 8Z" fill="#7ea6ff" />
        </marker>
      </defs>

      {edges.map((d) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" markerEnd="url(#wf-arrow)" />
          <path d={d} fill="none" stroke="url(#wf-edge)" strokeWidth="1.5" strokeLinecap="round" className="flow" />
        </g>
      ))}

      {failEdges.map((d) => (
        <path key={d} d={d} fill="none" stroke="rgba(199,204,212,0.35)" strokeWidth="1.25" strokeDasharray="2 5" strokeLinecap="round" />
      ))}

      {nodes.map((n) => (
        <g key={n.title}>
          <rect x={n.x} y={n.y} width={W} height={H} rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.13)" />
          <circle cx={n.x + W - 14} cy={n.y + 15} r="3" fill="#3d7bff" className="blink" style={{ animationDelay: `${n.d}s` }} />
          <text x={n.x + 14} y={n.y + 25} fill="#f3f5f8" fontSize="13" fontWeight="500">
            {n.title}
          </text>
          <text x={n.x + 14} y={n.y + 43} fill="#8b929e" fontSize="11">
            {n.sub}
          </text>
        </g>
      ))}

      {/* error handling */}
      <g>
        <rect x="225" y="240" width={W} height={H} rx="12" fill="rgba(255,255,255,0.02)" stroke="rgba(199,204,212,0.35)" strokeDasharray="4 4" />
        <text x="239" y="265" fill="#c7ccd4" fontSize="13" fontWeight="500">
          Error handling
        </text>
        <text x="239" y="283" fill="#8b929e" fontSize="11">
          If AI processing fails
        </text>
      </g>
    </svg>
  );
}
