import me from "../assets/me.webp";

/** My photo in a circle, with wide bands of evening colour behind it that open as you scroll. */
export default function Porthole() {
  return (
    <div className="porthole">
      <i /><i /><i />
      <img src={me} alt="Tanmaya Raghuwanshi in a dark suit, looking out over the lawn in front of a domed building." width="840" height="840" fetchPriority="high" />
    </div>
  );
}
