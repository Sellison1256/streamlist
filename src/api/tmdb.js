const apiKey = process.env.REACT_APP_TMDB_API_KEY;
const baseUrl = "https://api.themoviedb.org/3/"; // ensure trailing slash for URL(path, base)
const imageBaseUrl = "https://image.tmdb.org/t/p/w500";

function buildUrl(path, params) {
  if (!apiKey) {
    throw new Error("Missing REACT_APP_TMDB_API_KEY environment variable");
  }

  const url = new URL(path, baseUrl);
  url.searchParams.set("api_key", String(apiKey));

  if (params) {
    Object.keys(params).forEach((key) => {
      const value = params[key];
      if (value != null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
}

export async function fetchPopularMovies() {
  const url = buildUrl("/movie/popular", { language: "en-US", page: 1 });

  const response = await fetch(url);
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`Unable to fetch movies: ${response.status} ${response.statusText} ${body}`);
  }

  const data = await response.json();
  return Array.isArray(data.results) ? data.results : [];
}

export function getPosterUrl(path) {
  if (!path) return "";
  // ensure single slash between base and path
  return path.startsWith("/") ? `${imageBaseUrl}${path}` : `${imageBaseUrl}/${path}`;
}
