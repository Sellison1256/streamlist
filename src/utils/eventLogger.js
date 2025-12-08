function appendEvent(event) {
  try {
    const existing = window.localStorage.getItem("streamlist_events");
    const parsed = existing ? JSON.parse(existing) : [];
    const entry = {
      type: event.type,
      payload: event.payload,
      at: new Date().toISOString()
    };
    const next = [entry, ...parsed].slice(0, 200);
    window.localStorage.setItem("streamlist_events", JSON.stringify(next));
  } catch {}
}

export default appendEvent;
