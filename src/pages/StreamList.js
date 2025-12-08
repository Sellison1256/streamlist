import React, { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import appendEvent from "../utils/eventLogger";

const initialItems = [];

function StreamList() {
  const [items, setItems] = useLocalStorage("streamlist_items", initialItems);
  const [title, setTitle] = useState("");
  const [source, setSource] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (trimmedTitle === "") {
      return;
    }
    const item = {
      id: Date.now(),
      title: trimmedTitle,
      source: source.trim(),
      watched: false
    };
    const next = [item, ...items];
    setItems(next);
    appendEvent({ type: "ADD_ITEM", payload: { id: item.id, title: item.title, source: item.source } });
    setTitle("");
    setSource("");
  }

  function handleToggleWatched(id) {
    const next = items.map((item) =>
      item.id === id ? { ...item, watched: !item.watched } : item
    );
    const changed = next.find((entry) => entry.id === id);
    setItems(next);
    if (changed) {
      appendEvent({ type: "TOGGLE_WATCHED", payload: { id: changed.id, watched: changed.watched } });
    }
  }

  function handleRemove(id) {
    const item = items.find((entry) => entry.id === id);
    const next = items.filter((entry) => entry.id !== id);
    setItems(next);
    if (item) {
      appendEvent({ type: "REMOVE_ITEM", payload: { id: item.id, title: item.title } });
    }
  }

  return (
    <section className="page">
      <header className="page-header">
        <h1 className="page-title">My StreamList</h1>
        <p className="page-subtitle">
          Capture movies you want to watch and where you can find them.
        </p>
      </header>

      <form className="list-form" onSubmit={handleAdd}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Movie title"
          className="input"
        />
        <input
          type="text"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          placeholder="Platform or provider"
          className="input"
        />
        <button type="submit" className="button primary">
          Add
        </button>
      </form>

      {items.length === 0 ? (
        <p className="empty-state">Your list is empty. Add a movie to get started.</p>
      ) : (
        <ul className="list">
          {items.map((item) => (
            <li key={item.id} className={item.watched ? "list-item watched" : "list-item"}>
              <div className="list-item-main">
                <h2 className="list-item-title">{item.title}</h2>
                {item.source && <p className="list-item-source">{item.source}</p>}
              </div>
              <div className="list-item-actions">
                <button
                  type="button"
                  className="button subtle"
                  onClick={() => handleToggleWatched(item.id)}
                >
                  {item.watched ? "Unwatch" : "Watched"}
                </button>
                <button
                  type="button"
                  className="button danger"
                  onClick={() => handleRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default StreamList;
