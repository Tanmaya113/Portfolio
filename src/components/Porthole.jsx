import me from "../assets/me.webp";

/** My photo in a circle. The neon ring turns and the bands behind it open as you scroll. */
export default function Porthole() {
  return (
    <div className="porthole">
      <i /><i /><i />
      <span className="ring" />
      <img src={me} alt="Tanmaya Raghuwanshi in a dark suit, looking out over the lawn in front of a domed building." width="840" height="840" fetchPriority="high" />
    </div>
  );
}
