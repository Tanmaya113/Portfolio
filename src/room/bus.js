// Lets the page talk to the 3D room. The last message of each kind is kept, because the room loads later than the page.
const latest = {};
const listeners = {};

export function tell(kind, value) {
  latest[kind] = value;
  listeners[kind]?.(value);
}

export function listen(kind, fn) {
  listeners[kind] = fn;
  if (kind in latest) fn(latest[kind]);
  return () => { if (listeners[kind] === fn) delete listeners[kind]; };
}
