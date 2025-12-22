import React, { useEffect, useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import '../styles/discover.css';

function toPriceFromId(id) {
  const n = Number(String(id).replace(/\D/g, '')) || 0;
  const base = 6.99 + (n % 700) / 100;
  return Number(base.toFixed(2));
}

export default function Discover() {
  const { addItem } = useCart();
  const [query, setQuery] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const apiKey = process.env.REACT_APP_TMDB_API_KEY;

  const endpoint = useMemo(() => {
    if (!apiKey) return null;
    const base = 'https://api.themoviedb.org/3';
    if (query.trim()) {
      const q = encodeURIComponent(query.trim());
      return `${base}/search/movie?api_key=${apiKey}&query=${q}&include_adult=false`;
    }
    return `${base}/trending/movie/week?api_key=${apiKey}`;
  }, [apiKey, query]);

  useEffect(() => {
    let ignore = false;

    const run = async () => {
      if (!endpoint) {
        setError('Missing REACT_APP_TMDB_API_KEY in your .env file.');
        setItems([]);
        return;
      }

      setError('');
      setLoading(true);
      try {
        const res = await fetch(endpoint);
        if (!res.ok) throw new Error(`TMDB request failed: ${res.status}`);
        const data = await res.json();
        const results = Array.isArray(data?.results) ? data.results : [];
        if (!ignore) setItems(results);
      } catch (e) {
        if (!ignore) setError(e?.message || 'Failed to load movies.');
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    run();
    return () => {
      ignore = true;
    };
  }, [endpoint]);

  const onAdd = (m) => {
    addItem({
      id: m.id,
      title: m.title,
      poster_path: m.poster_path,
      price: toPriceFromId(m.id),
    });
  };

  return (
    <div className="discoverPage">
      <div className="discoverHeader">
        <h1>Discover</h1>
        <p>Browse movies and add them to your cart.</p>
      </div>

      <div className="discoverControls">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies (optional)"
          className="discoverSearch"
        />
      </div>

      {error ? <div className="discoverError">{error}</div> : null}
      {loading ? <div className="discoverLoading">Loading…</div> : null}

      <div className="discoverGrid">
        {items.map((m) => {
          const poster = m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : '';
          const price = toPriceFromId(m.id);
          return (
            <div key={m.id} className="discoverCard">
              {poster ? <img src={poster} alt={m.title} className="discoverPoster" /> : <div className="discoverPosterPlaceholder" />}
              <div className="discoverBody">
                <div className="discoverTitle">{m.title}</div>
                <div className="discoverMeta">
                  <span>${price.toFixed(2)}</span>
                  <span>{m.release_date ? m.release_date.slice(0, 4) : ''}</span>
                </div>
                <button type="button" className="addBtn" onClick={() => onAdd(m)}>
                  Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
