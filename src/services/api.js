const API_KEY = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NDU5OTI1ZDQ4YmFjNWZlMTEzNTQ2ZTBlMTcwZDRlNSIsIm5iZiI6MTc4NTIwODM5Mi4xMDcsInN1YiI6IjZhNjgxZTQ4MDY5YjU3YTAwYTY4OWMyYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.qJgTupJtAxJtXJd6NRNaPzEWZA5MQRw9R0T7dcZ8lpc";
const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

const fetchOptions = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

async function fetchFromTMDB(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`, fetchOptions);
  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

export const getTrendingMovies = async () => (await fetchFromTMDB("/trending/movie/week")).results || [];
export const getPopularMovies = async () => (await fetchFromTMDB("/movie/popular")).results || [];
export const getTopRatedMovies = async () => (await fetchFromTMDB("/movie/top_rated")).results || [];
export const getNowPlayingMovies = async () => (await fetchFromTMDB("/movie/now_playing")).results || [];
export const getUpcomingMovies = async () => (await fetchFromTMDB("/movie/upcoming")).results || [];

export const getTrendingTVShows = async () => (await fetchFromTMDB("/trending/tv/week")).results || [];
export const getPopularTVShows = async () => (await fetchFromTMDB("/tv/popular")).results || [];
export const getTopRatedTVShows = async () => (await fetchFromTMDB("/tv/top_rated")).results || [];

export async function searchMulti(query) {
  if (!query?.trim()) return [];
  const data = await fetchFromTMDB(`/search/multi?query=${encodeURIComponent(query.trim())}&include_adult=false`);
  return (data.results || []).filter((item) => item.media_type !== "person");
}

export const getMediaDetails = (id, mediaType = "movie") => fetchFromTMDB(`/${mediaType}/${id}`);

export async function getCredits(id, mediaType = "movie") {
  const data = await fetchFromTMDB(`/${mediaType}/${id}/credits`);
  return data.cast || [];
}

export async function getVideos(id, mediaType = "movie") {
  const data = await fetchFromTMDB(`/${mediaType}/${id}/videos`);
  return data.results || [];
}

export async function getSimilar(id, mediaType = "movie") {
  const data = await fetchFromTMDB(`/${mediaType}/${id}/similar`);
  return data.results || [];
}

export async function getItemWatchProviders(id, mediaType = "movie") {
  const data = await fetchFromTMDB(`/${mediaType}/${id}/watch/providers`);
  const results = data.results || {};
  return results.IN || results.US || Object.values(results)[0] || null;
}

export async function getWatchProviders(region = "IN") {
  try {
    const data = await fetchFromTMDB(`/watch/providers/movie?watch_region=${region}`);
    return data.results || [];
  } catch {
    return [];
  }
}

export async function getContentByProvider(providerId, mediaType = "movie", page = 1) {
  const data = await fetchFromTMDB(
    `/discover/${mediaType}?with_watch_providers=${providerId}&watch_region=US&sort_by=popularity.desc&page=${page}`
  );
  return data.results || [];
}
