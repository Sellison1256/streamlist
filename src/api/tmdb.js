const apiKey = process.env.REACT_APP_TMDB_API_KEY;
const baseUrl = "https://api.themoviedb.org/3";
const imageBaseUrl = "https://image.tmdb.org/t/p/w500";

function buildUrl(path, params) {
  const url = new URL(baseUrl + path);
  url.searchParams.set("api_key", apiKey || "");
  if (params) {
    Object.keys(params).forEach((key) => {
      const value = params[key];
      if (value != null && value !== "") {
        url.searchParams.set(key, value);
      }
    });
  }
  return url.toString();
}

export async function fetchPopularMovies() {
  const url = buildUrl("/movie/popular", { language: "en-US", page: 1 });
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Unable to fetch movies");
  }
  const data = await response.json();
  return data.results || [];
}

export function getPosterUrl(path) {
  if (!path) {
    return "";
  }
  return imageBaseUrl + path;
}
