import { LOGO } from "../lib/logo-data";

const LETTERS = ["B", "n", "i", "f", "u", "dot"];

/** One eye. The iris is teal and the pupil moves by `look` (logo units). */
function Eye({ n, look, uid }) {
  const [outer, hole] = LOGO[`iris${n}`].d.split("Z").map((s) => `${s}Z`);
  const clip = `${uid}-iris${n}`;
  return (
    <g>
      <path d={LOGO[`o${n}`].d} fill="var(--yellow)" />
      <clipPath id={clip}><path d={outer} /></clipPath>
      <path d={outer} fill="var(--teal)" stroke="var(--teal)" strokeWidth="5" />
      <g clipPath={`url(#${clip})`}>
        <g className="pupil" style={{ transform: `translate(${look.x}px, ${look.y}px)` }}>
          <path d={hole} fill="var(--navy)" />
          <path d={LOGO[`hi${n}`].d} fill="#E4ECEF" />
        </g>
      </g>
    </g>
  );
}

const CENTER = { x: 0, y: 0 };

export function Eyes({ look = CENTER, uid, className }) {
  return (
    <svg viewBox="440 105 540 390" className={className} aria-hidden="true">
      <path className="brow" d={LOGO.brow1.d} fill="var(--yellow)" />
      <path className="brow brow-2" d={LOGO.brow2.d} fill="var(--yellow)" />
      <g className="lids">
        <Eye n="1" look={look} uid={uid} />
        <Eye n="2" look={look} uid={uid} />
      </g>
    </svg>
  );
}

export function Wordmark({ uid }) {
  return (
    <span className="wordmark">
      <svg viewBox="55 100 1475 500" role="img" aria-label="Boonifu">
        {LETTERS.map((k) => <path key={k} d={LOGO[k].d} fill="var(--yellow)" />)}
        <path d={LOGO.brow1.d} fill="var(--yellow)" />
        <path d={LOGO.brow2.d} fill="var(--yellow)" />
        <Eye n="1" look={CENTER} uid={uid} />
        <Eye n="2" look={CENTER} uid={uid} />
      </svg>
      <span>Studios</span>
    </span>
  );
}
