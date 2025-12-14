function appendEvent(event) {
  if (!event || typeof event.type !== "string") return;
  if (typeof window === "undefined" || !window.localStorage) return;

  const key = "streamlist_events";

  try {
    const raw = window.localStorage.getItem(key);
    let parsed = [];
    if (raw) {
      try {
        const maybe = JSON.parse(raw);
        parsed = Array.isArray(maybe) ? maybe : [];
      } catch {
        parsed = [];
      }
    }

    const entry = {
      type: event.type,
      payload: event.payload ?? {},
      at: new Date().toISOString(),
    };

    const next = [entry, ...parsed].slice(0, 200);
    window.localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // ignore storage/read/write errors (quota, disabled, SSR, etc.)
  }
}

export default appendEvent;
