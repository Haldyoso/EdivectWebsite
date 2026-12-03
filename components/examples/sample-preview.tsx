import type { PreviewKind } from "@/lib/examples";

/**
 * Schematic previews of sample files: a sketch of what the file is, not a
 * screenshot of it (the site shows no fabricated app windows).
 */

const INK = "#3E4453";
const RED = "#E53335";
const GREEN = "#23A55A";

function Sheet({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="124" height="108" fill="#fff" stroke={INK} />
      <path d="M12 82h96M12 30v52M40 30l40 44" stroke={INK} fill="none" />
      {label && (
        <text x="78" y="100" fontSize="12" fill={INK} fontFamily="Segoe UI, sans-serif">
          {label}
        </text>
      )}
    </g>
  );
}

export function SamplePreview({ kind }: { kind: PreviewKind }) {
  return (
    <svg className="xs-preview" viewBox="0 0 200 150" role="img" aria-hidden="true">
      {kind === "pdf-pair" && (
        <>
          <rect width="200" height="150" fill="#F4F6FA" />
          <Sheet x={18} y={12} label="rev C" />
          <Sheet x={58} y={30} label="rev D" />
        </>
      )}
      {kind === "report" && (
        <>
          <rect width="200" height="150" fill="#F4F6FA" />
          <rect x="12" y="12" width="80" height="9" fill="#0B0D14" />
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${12 + i * 94} 32)`}>
              <rect width="82" height="74" fill="#fff" stroke="#C3CAD7" />
              <path d="M8 56h64M8 16v40M30 16l24 34" stroke={INK} fill="none" />
            </g>
          ))}
          <circle cx="166" cy="62" r="12" fill="none" stroke={RED} strokeWidth="2" />
          <rect x="12" y="116" width="176" height="7" fill={GREEN} opacity=".5" />
          <rect x="12" y="128" width="120" height="7" fill={RED} opacity=".5" />
        </>
      )}
      {kind === "task" && (
        <>
          <rect width="200" height="150" fill="#F4F6FA" />
          <rect x="16" y="12" width="168" height="126" fill="#fff" stroke="#C3CAD7" />
          <path d="M30 96h100M30 40v56" stroke={INK} />
          <ellipse cx="132" cy="44" rx="26" ry="16" fill="none" stroke={RED} strokeWidth="2" />
          <rect x="124" y="104" width="52" height="22" fill="#FFF6C9" stroke="#C9A800" />
        </>
      )}
      {kind === "vector" && (
        <>
          <rect width="200" height="150" fill="#12151D" />
          <circle cx="100" cy="75" r="46" fill="none" stroke="#E8EAF0" strokeWidth="1.5" />
          <circle cx="100" cy="75" r="18" fill="none" stroke="#E8EAF0" />
          <path d="M40 75h120M100 20v110" stroke="#3E4453" strokeDasharray="4 3" />
        </>
      )}
      {kind === "project" && (
        <>
          <rect width="200" height="150" fill="#12151D" />
          <path d="M100 27 147 61 129 116H71L53 61Z" fill="none" stroke="#E8EAF0" strokeWidth="2" />
          <path d="M100 27 129 116 53 61H147L71 116Z" fill="none" stroke="#1167F5" />
        </>
      )}
      {kind === "table" && (
        <>
          <rect width="200" height="150" fill="#fff" />
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <rect key={r} x="12" y={14 + r * 21} width="176" height="17" fill={r ? "#F4F6FA" : "#C3CAD7"} />
          ))}
        </>
      )}
    </svg>
  );
}
