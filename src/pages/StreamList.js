import React, { useState, useEffect } from "react";

function StreamList() {
  const [movieTitle, setMovieTitle] = useState("");
  const [platform, setPlatform] = useState("");
  const [mood, setMood] = useState("");
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem("streamlist-items");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [
          { id: 1, title: "Seven Samurai", platform: "Max", mood: "Epic", completed: false },
          { id: 2, title: "The Godfather", platform: "Paramount+", mood: "Family night", completed: false },
          { id: 3, title: "Blade Runner (Final Cut)", platform: "Prime Video", mood: "Cyberpunk", completed: true }
        ];
      }
    }
    return [
      { id: 1, title: "Seven Samurai", platform: "Max", mood: "Epic", completed: false },
      { id: 2, title: "The Godfather", platform: "Paramount+", mood: "Family night", completed: false },
      { id: 3, title: "Blade Runner (Final Cut)", platform: "Prime Video", mood: "Cyberpunk", completed: true }
    ];
  });

  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingPlatform, setEditingPlatform] = useState("");
  const [editingMood, setEditingMood] = useState("");

  useEffect(() => {
    localStorage.setItem("streamlist-items", JSON.stringify(items));
  }, [items]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const titleTrimmed = movieTitle.trim();
    const platformTrimmed = platform.trim();
    const moodTrimmed = mood.trim();

    if (!titleTrimmed) return;

    const newItem = {
      id: Date.now(),
      title: titleTrimmed,
      platform: platformTrimmed || "Any",
      mood: moodTrimmed || "Any",
      completed: false
    };

    setItems((prev) => [newItem, ...prev]);

    setMovieTitle("");
    setPlatform("");
    setMood("");
  };

  const toggleCompleted = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditingTitle("");
      setEditingPlatform("");
      setEditingMood("");
    }
  };

  const startEditing = (item) => {
    setEditingId(item.id);
    setEditingTitle(item.title);
    setEditingPlatform(item.platform);
    setEditingMood(item.mood);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingTitle("");
    setEditingPlatform("");
    setEditingMood("");
  };

  const saveEditing = (id) => {
    const titleTrimmed = editingTitle.trim();
    if (!titleTrimmed) return;

    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              title: titleTrimmed,
              platform: editingPlatform.trim() || "Any",
              mood: editingMood.trim() || "Any"
            }
          : item
      )
    );
    cancelEditing();
  };

  const clearCompleted = () => {
    setItems((prev) => prev.filter((item) => !item.completed));
  };

  const markAllCompleted = () => {
    setItems((prev) => prev.map((item) => ({ ...item, completed: true })));
  };

  const filteredItems = items.filter((item) => {
    if (filter === "active") return !item.completed;
    if (filter === "completed") return item.completed;
    return true;
  });

  const totalCount = items.length;
  const completedCount = items.filter((i) => i.completed).length;
  const activeCount = totalCount - completedCount;

  return (
    <section className="page page-streamlist">
      <div className="page-header">
        <h1>StreamList Dashboard</h1>
        <p className="page-subtitle">
          Jot down movies in seconds, track what you have watched, and keep
          movie night stress-free.
        </p>
      </div>

      <div className="streamlist-layout">
        <div className="card card-input">
          <h2>Add a Movie</h2>
          <p className="card-helper">
            Think of a title? Capture it before it disappears.
          </p>

          <form onSubmit={handleSubmit} className="streamlist-form">
            <label htmlFor="movieTitle" className="form-label">
              Movie title
            </label>
            <input
              id="movieTitle"
              type="text"
              className="form-input"
              placeholder="e.g., Dune: Part Two"
              value={movieTitle}
              onChange={(e) => setMovieTitle(e.target.value)}
            />

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="platform" className="form-label">
                  Where to stream
                </label>
                <input
                  id="platform"
                  type="text"
                  className="form-input"
                  placeholder="e.g., Netflix, Hulu, Max"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="mood" className="form-label">
                  Vibe / mood
                </label>
                <input
                  id="mood"
                  type="text"
                  className="form-input"
                  placeholder="e.g., Cozy, Sci-Fi, Family"
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary">
              <span className="icon material-symbols-rounded">add</span>
              Add to StreamList
            </button>
          </form>

          <div className="quick-actions">
            <button
              type="button"
              className="btn-ghost"
              onClick={markAllCompleted}
              disabled={!items.length}
            >
              <span className="icon material-symbols-rounded">done_all</span>
              Mark all watched
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={clearCompleted}
              disabled={!completedCount}
            >
              <span className="icon material-symbols-rounded">delete_sweep</span>
              Clear watched
            </button>
          </div>

          <div className="stats-row">
            <span>
              <strong>{totalCount}</strong> total
            </span>
            <span>
              <strong>{activeCount}</strong> to watch
            </span>
            <span>
              <strong>{completedCount}</strong> watched
            </span>
          </div>
        </div>

        <div className="card card-list">
          <div className="card-list-header">
            <div>
              <h2>Your StreamList</h2>
              <p className="card-helper">
                Tap the checkmark to complete, the pencil to edit, and the
                trash can to delete.
              </p>
            </div>
            <div className="filter-pill-row">
              <button
                type="button"
                className={
                  filter === "all" ? "filter-pill filter-pill-active" : "filter-pill"
                }
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button
                type="button"
                className={
                  filter === "active"
                    ? "filter-pill filter-pill-active"
                    : "filter-pill"
                }
                onClick={() => setFilter("active")}
              >
                To watch
              </button>
              <button
                type="button"
                className={
                  filter === "completed"
                    ? "filter-pill filter-pill-active"
                    : "filter-pill"
                }
                onClick={() => setFilter("completed")}
              >
                Watched
              </button>
            </div>
          </div>

          {!filteredItems.length ? (
            <div className="empty-state">
              <span className="icon-lg material-symbols-rounded">
                local_movies
              </span>
              <p>No movies here yet.</p>
              <p className="card-helper">
                Add a title on the left to build tonight&apos;s perfect lineup.
              </p>
            </div>
          ) : (
            <ul className="movie-list">
              {filteredItems.map((item) => {
                const isEditing = editingId === item.id;
                return (
                  <li
                    key={item.id}
                    className={
                      "movie-list-item" +
                      (item.completed ? " movie-list-item-completed" : "")
                    }
                  >
                    <button
                      type="button"
                      className={
                        "icon-btn check-btn" +
                        (item.completed ? " check-btn-active" : "")
                      }
                      onClick={() => toggleCompleted(item.id)}
                      aria-label={
                        item.completed ? "Mark as not watched" : "Mark as watched"
                      }
                    >
                      <span className="material-symbols-rounded">
                        {item.completed ? "check_circle" : "radio_button_unchecked"}
                      </span>
                    </button>

                    <div className="movie-main">
                      {isEditing ? (
                        <>
                          <input
                            type="text"
                            className="form-input form-input-sm"
                            value={editingTitle}
                            onChange={(e) => setEditingTitle(e.target.value)}
                          />
                          <div className="movie-meta-edit">
                            <input
                              type="text"
                              className="form-input form-input-sm"
                              placeholder="Platform"
                              value={editingPlatform}
                              onChange={(e) => setEditingPlatform(e.target.value)}
                            />
                            <input
                              type="text"
                              className="form-input form-input-sm"
                              placeholder="Mood"
                              value={editingMood}
                              onChange={(e) => setEditingMood(e.target.value)}
                            />
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="movie-title-row">
                            <span className="movie-title-text">
                              {item.title}
                            </span>
                            {item.mood && (
                              <span className="movie-pill">{item.mood}</span>
                            )}
                          </div>
                          <div className="movie-meta">
                            <span className="movie-platform">
                              <span className="material-symbols-rounded icon-inline">
                                tv
                              </span>
                              {item.platform}
                            </span>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="movie-actions">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => saveEditing(item.id)}
                            aria-label="Save"
                          >
                            <span className="material-symbols-rounded">save</span>
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={cancelEditing}
                            aria-label="Cancel"
                          >
                            <span className="material-symbols-rounded">close</span>
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => startEditing(item)}
                            aria-label="Edit"
                          >
                            <span className="material-symbols-rounded">edit</span>
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => deleteItem(item.id)}
                            aria-label="Delete"
                          >
                            <span className="material-symbols-rounded">
                              delete
                            </span>
                          </button>
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default StreamList;
