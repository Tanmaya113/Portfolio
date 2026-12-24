const RINGS = [150, 205, 280, 385];

/** A round photograph with rings of light around it. One ring is a clock, with a lamp at the current hour. */
export default function Porthole({ src, alt, hour, eager }) {
  const angle = (hour / 12) * Math.PI * 2;
  const at = (r) => [400 + Math.sin(angle) * r, 400 - Math.cos(angle) * r];
  const [x, y] = at(RINGS[1]);
  const [tx, ty] = at(hour === 6 ? RINGS[1] - 27 : RINGS[1] + 34);
  return (
    <div className="porthole">
      <i className="ripple" /><i className="ripple" />
      <svg viewBox="0 0 800 800" aria-hidden="true">
        {RINGS.map((r, i) => <circle key={r} cx="400" cy="400" r={r} opacity={0.5 - i * 0.12} />)}
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M400 187v16" transform={`rotate(${i * 30} 400 400)`} />)}
        <circle className="now" cx={x} cy={y} r="7" />
        <text x={tx} y={ty + 6}>{hour} am</text>
      </svg>
      <img src={src} alt={alt} width="840" height="840" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} />
    </div>
  );
}
