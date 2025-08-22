import axios from "axios";

const API_BASE = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;         // v3 key
const READ_TOKEN = import.meta.env.VITE_TMDB_READ_TOKEN;   // v4 read token

const client = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: READ_TOKEN ? { Authorization: `Bearer ${READ_TOKEN}` } : undefined,
});

function withKey(params = {}) {
  // If using v4 token, do not add api_key query param
  if (READ_TOKEN) return { ...params, language: "en-US", include_adult: false };

  // Else require v3 API key
  if (!API_KEY) throw new Error("Missing TMDB key. Set VITE_TMDB_API_KEY in .env");
  return { ...params, api_key: API_KEY, language: "en-US", include_adult: false };
}

/* Movies */
export async function getTrending(page = 1) {
  const { data } = await client.get("/trending/movie/week", { params: withKey({ page }) });
  return data;
}
export async function searchMovies(query, page = 1) {
  const { data } = await client.get("/search/movie", { params: withKey({ query, page }) });
  return data;
}
export async function getMovie(id) {
  const { data } = await client.get(`/movie/${id}`, {
    params: withKey({ append_to_response: "videos,credits,recommendations" }),
  });
  return data;
}
export async function getGenres() {
  const { data } = await client.get("/genre/movie/list", { params: withKey() });
  return data;
}
export async function discoverMovies({ page = 1, with_genres = [] } = {}) {
  const { data } = await client.get("/discover/movie", {
    params: withKey({ page, with_genres: with_genres.join(",") }),
  });
  return data;
}

/* TV */
export async function getTrendingTV(page = 1) {
  const { data } = await client.get("/trending/tv/week", { params: withKey({ page }) });
  return data;
}
export async function getTVShow(id) {
  const { data } = await client.get(`/tv/${id}`, {
    params: withKey({ append_to_response: "videos,credits,recommendations" }),
  });
  return data;
}
export async function searchTV(query, page = 1) {
  const { data } = await client.get("/search/tv", { params: withKey({ query, page }) });
  return data;
}

/* People */
export async function searchPeople(query, page = 1) {
  const { data } = await client.get("/search/person", { params: withKey({ query, page }) });
  return data;
}
export async function getPerson(id) {
  const { data } = await client.get(`/person/${id}`, {
    params: withKey({ append_to_response: "images,combined_credits" }),
  });
  return data;
}

/* Image helper */
export function posterUrl(path, size = "w500") {
  return path
    ? `https://image.tmdb.org/t/p/${size}${path}`
    : "https://via.placeholder.com/500x750?text=No+Image";
}
