import React, { useEffect, useState } from "react";
import { fetchPopularMovies, getPosterUrl } from "../api/tmdb";
import appendEvent from "../utils/eventLogger";
import { useCart } from "../context/CartContext";

function getMoviePrice(movie) {
  const rating = typeof movie.vote_average === "number" ? movie.vote_average : 5;
  const value = 3 + rating * 0.5;
  return Number(value.toFixed(2));
}

function Movies() {
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState("idle");
  const { addItem } = useCart();

  useEffect(() => {
    let active = true;
    async function load() {
      setStatus("loading");
      try {
        const results = await fetchPopularMovies();
        if (active) {
          setMovies(results);
          setStatus("success");
          appendEvent({ type: "LOAD_TMDB_POPULAR", payload: { count: results.length } });
        }
      } catch (error) {
        setStatus("error");
        appendEvent({ type: "LOAD_TMDB_ERROR", payload: { message: String(error) } });
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  function handleAddToCart(movie) {
    const price = getMoviePrice(movie);
    addItem({
      id: movie.id,
      title: movie.title,
      price,
      quantity: 1,
      source: "TMDB",
      image: getPosterUrl(movie.poster_path)
    });
  }

  return (
    <section className="page">
      <header className="page-header">
        <h1 className="page-title">Discover From TMDB</h1>
        <p className="page-subtitle">
          Popular movies from The Movie Database API.
        </p>
      </header>

      {status === "loading" && <p className="status">Loading movies from TMDB.</p>}
      {status === "error" && (
        <p className="status error">
          Something went wrong while loading movies. Check your API key and try again.
        </p>
      )}

      {status === "success" && movies.length === 0 && (
        <p className="status">No movies were returned.</p>
      )}

      {movies.length > 0 && (
        <div className="grid">
          {movies.map((movie) => (
            <article key={movie.id} className="movie-card">
              {getPosterUrl(movie.poster_path) ? (
                <img
                  className="movie-poster"
                  src={getPosterUrl(movie.poster_path)}
                  alt={movie.title}
                />
              ) : (
                <div className="movie-poster placeholder">
                  <span className="movie-placeholder-text">{movie.title}</span>
                </div>
              )}
              <div className="movie-body">
                <h2 className="movie-title">{movie.title}</h2>
                {movie.release_date && (
                  <p className="movie-meta">Released {movie.release_date}</p>
                )}
                <p className="movie-meta">Price ${getMoviePrice(movie).toFixed(2)}</p>
                {movie.vote_average != null && (
                  <p className="movie-meta">Rating {movie.vote_average.toFixed(1)}</p>
                )}
                {movie.overview && (
                  <p className="movie-overview">
                    {movie.overview.length > 180
                      ? movie.overview.slice(0, 177) + "..."
                      : movie.overview}
                  </p>
                )}
                <button
                  type="button"
                  className="button primary movie-cart-button"
                  onClick={() => handleAddToCart(movie)}
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Movies;
