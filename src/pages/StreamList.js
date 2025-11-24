import React, { useState } from "react";

function StreamList() {
  const [movieTitle, setMovieTitle] = useState("");
  const [items, setItems] = useState([
    { id: 1, title: "Seven Samurai (Kurosawa Rewatch Queue)" },
    { id: 2, title: "The Godfather – Family Night Cut" },
    { id: 3, title: "Blade Runner: Final Final Director’s Cut" },
    { id: 4, title: "A Knight's Tale" }
  ]);

  const handleSubmit = e => {
    e.preventDefault();
    const trimmed = movieTitle.trim();
    if (!trimmed) return;
    const newItem = { id: Date.now(), title: trimmed };
    setItems(prev => [newItem, ...prev]);
    console.log("StreamList – new movie added:", newItem);
    setMovieTitle("");
  };

  return (
    <section className="page page-streamlist">
      <div className="page-header">
        <h1>StreamList Dashboard</h1>
        <p className="page-subtitle">
          Quickly jot down movies to watch later and keep streaming nights organized.
        </p>
      </div>

      <div className="streamlist-layout">
        <div className="card card-input">
          <h2>Add a Movie</h2>
          <p className="card-helper">Enter a title and StreamList will remember it.</p>

          <form onSubmit={handleSubmit} className="streamlist-form">
            <label htmlFor="movieTitle" className="form-label">Movie Title</label>
            <input
              id="movieTitle"
              type="text"
              className="form-input"
              placeholder="e.g., Inception"
              value={movieTitle}
              onChange={e => setMovieTitle(e.target.value)}
            />
            <button type="submit" className="btn-primary">Add to StreamList</button>
          </form>
        </div>

        <div className="card card-list">
          <h2>Current StreamList</h2>

          {items.length === 0 ? (
            <p className="empty-message">No movies yet.</p>
          ) : (
            <ul className="movie-list">
              {items.map(item => (
                <li key={item.id} className="movie-list-item">
                  <span className="movie-bullet">•</span>
                  <span className="movie-title-text">{item.title}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default StreamList;
