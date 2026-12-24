import me from "../assets/me.webp";

const RINGS = [150, 205, 280, 385];

/** My photo in a circle, with rings spreading from it. */
export default function Porthole() {
  return (
    <div className="porthole">
      <i className="ripple" /><i className="ripple" />
      <svg viewBox="0 0 800 800" aria-hidden="true">
        {RINGS.map((r, i) => <circle key={r} cx="400" cy="400" r={r} opacity={0.5 - i * 0.12} />)}
      </svg>
      <img src={me} alt="Tanmaya Raghuwanshi in a dark suit, looking out over the lawn in front of a domed building." width="840" height="840" fetchPriority="high" />
    </div>
  );
}
