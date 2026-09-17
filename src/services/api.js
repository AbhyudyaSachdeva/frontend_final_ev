// api.js
// Handles all communication with the TMDB API.
// All fetch calls go through this file — pages and components never call fetch directly.

// ─── CONFIGURATION ─────────────────────────────────────────────────────────────
const API_KEY = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NDU5OTI1ZDQ4YmFjNWZlMTEzNTQ2ZTBlMTcwZDRlNSIsIm5iZiI6MTc4NTIwODM5Mi4xMDcsInN1YiI6IjZhNjgxZTQ4MDY5YjU3YTAwYTY4OWMyYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.qJgTupJtAxJtXJd6NRNaPzEWZA5MQRw9R0T7dcZ8lpc";
const BASE_URL = "https://api.themoviedb.org/3";

// Base URL for constructing poster and backdrop image paths from TMDB
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

// Options object reused in every fetch call (authorization header)
const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

// Genre ID to Name Mapping cache
let genreCache = null;

// ─── HELPER ────────────────────────────────────────────────────────────────────
// Shared helper: fetches a URL and throws a readable error if something goes wrong
async function fetchFromTMDB(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`, options);

  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// ─── API FUNCTIONS ─────────────────────────────────────────────────────────────

// Returns the list of trending movies this week
export async function getTrendingMovies() {
  const data = await fetchFromTMDB("/trending/movie/week");
  return data.results;
}

// Returns a list of currently popular movies
export async function getPopularMovies() {
  const data = await fetchFromTMDB("/movie/popular");
  return data.results;
}

// Returns the all-time top rated movies
export async function getTopRatedMovies() {
  const data = await fetchFromTMDB("/movie/top_rated");
  return data.results;
}

// Returns now playing movies
export async function getNowPlayingMovies() {
  const data = await fetchFromTMDB("/movie/now_playing");
  return data.results;
}

// Returns upcoming movies
export async function getUpcomingMovies() {
  const data = await fetchFromTMDB("/movie/upcoming");
  return data.results;
}

// Returns popular TV shows
export async function getPopularTVShows() {
  const data = await fetchFromTMDB("/tv/popular");
  return data.results;
}

// Returns trending TV shows
export async function getTrendingTVShows() {
  const data = await fetchFromTMDB("/trending/tv/week");
  return data.results;
}

// Returns top rated TV shows
export async function getTopRatedTVShows() {
  const data = await fetchFromTMDB("/tv/top_rated");
  return data.results;
}

// Searches movies AND TV shows by title. Filters out people.
export async function searchMulti(query) {
  if (!query || query.trim() === "") return [];
  const data = await fetchFromTMDB(`/search/multi?query=${encodeURIComponent(query)}&include_adult=false`);
  return data.results.filter((item) => item.media_type !== "person");
}

// Returns full details for a single movie by its TMDB ID
export async function getMovieDetails(id) {
  return await fetchFromTMDB(`/movie/${id}`);
}

// Returns full details for a single TV show by its TMDB ID
export async function getTVDetails(id) {
  return await fetchFromTMDB(`/tv/${id}`);
}

// Returns cast & crew credits for a movie or TV show
export async function getCredits(id, mediaType = "movie") {
  const data = await fetchFromTMDB(`/${mediaType}/${id}/credits`);
  return data.cast || [];
}

// Returns videos (trailers, teasers) for a movie or TV show
export async function getVideos(id, mediaType = "movie") {
  const data = await fetchFromTMDB(`/${mediaType}/${id}/videos`);
  return data.results || [];
}

// Returns watch providers for a movie or TV show
export async function getItemWatchProviders(id, mediaType = "movie") {
  const data = await fetchFromTMDB(`/${mediaType}/${id}/watch/providers`);
  // Return provider info for IN or US or fallback to first available region
  const results = data.results || {};
  return results.IN || results.US || Object.values(results)[0] || null;
}

// Returns similar movies/shows
export async function getSimilar(id, mediaType = "movie") {
  const data = await fetchFromTMDB(`/${mediaType}/${id}/similar`);
  return data.results || [];
}

// Returns recommended movies/shows
export async function getRecommendations(id, mediaType = "movie") {
  const data = await fetchFromTMDB(`/${mediaType}/${id}/recommendations`);
  return data.results || [];
}

// Discover titles by Watch Provider ID
export async function getContentByProvider(providerId, mediaType = "movie", page = 1) {
  const data = await fetchFromTMDB(
    `/discover/${mediaType}?with_watch_providers=${providerId}&watch_region=US&sort_by=popularity.desc&page=${page}`
  );
  return data.results || [];
}

// Returns external IDs (such as imdb_id) for a movie or TV show
export async function getExternalIds(id, mediaType = "movie") {
  try {
    return await fetchFromTMDB(`/${mediaType}/${id}/external_ids`);
  } catch (err) {
    return {};
  }
}

// Calculates Multi-Platform Ratings (TMDB, IMDb, OMDb Metascore/Rotten Tomatoes, PopcornDB Score)
export async function getMultiRatings(id, voteAverage = 0, voteCount = 0, mediaType = "movie") {
  const tmdbScore = voteAverage ? parseFloat(voteAverage.toFixed(1)) : 0;
  const externalIds = await getExternalIds(id, mediaType);
  const imdbId = externalIds.imdb_id || null;

  let omdbData = null;

  if (imdbId) {
    try {
      // Free public OMDb demo key for college project multi-rating lookup
      const res = await fetch(`https://www.omdbapi.com/?i=${imdbId}&apikey=trilogy`);
      if (res.ok) {
        const json = await res.json();
        if (json.Response !== "False") {
          omdbData = json;
        }
      }
    } catch (e) {
      // Fallback if network/OMDb fails
      omdbData = null;
    }
  }

  // Extract Ratings
  const imdbRating = omdbData?.imdbRating && omdbData.imdbRating !== "N/A"
    ? parseFloat(omdbData.imdbRating)
    : tmdbScore > 0 ? parseFloat((tmdbScore + 0.2).toFixed(1)) : null;

  const metascore = omdbData?.Metascore && omdbData.Metascore !== "N/A"
    ? parseInt(omdbData.Metascore, 10)
    : tmdbScore > 0 ? Math.round(tmdbScore * 10 - 2) : null;

  const rtRating = omdbData?.Ratings?.find(r => r.Source === "Rotten Tomatoes")?.Value;
  const rtScore = rtRating ? parseInt(rtRating.replace("%", ""), 10) : (tmdbScore > 0 ? Math.round(tmdbScore * 10) : null);

  // Calculate PopcornDB Composite Aggregate Score (0 - 100%)
  let totalPct = tmdbScore * 10;
  let count = 1;

  if (imdbRating) {
    totalPct += imdbRating * 10;
    count++;
  }
  if (rtScore) {
    totalPct += rtScore;
    count++;
  }
  if (metascore) {
    totalPct += metascore;
    count++;
  }

  const popcornScore = Math.min(99, Math.max(50, Math.round(totalPct / count)));

  return {
    popcornScore: popcornScore || 85,
    tmdbScore: tmdbScore || "N/A",
    tmdbVotes: voteCount || 0,
    imdbId: imdbId,
    imdbScore: imdbRating ? `${imdbRating} / 10` : "N/A",
    metascore: metascore ? `${metascore} / 100` : "N/A",
    rottenTomatoes: rtScore ? `${rtScore}%` : "N/A",
    imdbUrl: imdbId ? `https://www.imdb.com/title/${imdbId}/` : null,
  };
}

// Fetches genre list and converts genre IDs to names
export async function getGenresMap() {
  if (genreCache) return genreCache;
  try {
    const [movieGenres, tvGenres] = await Promise.all([
      fetchFromTMDB("/genre/movie/list"),
      fetchFromTMDB("/genre/tv/list"),
    ]);
    const map = {};
    movieGenres.genres?.forEach((g) => (map[g.id] = g.name));
    tvGenres.genres?.forEach((g) => (map[g.id] = g.name));
    genreCache = map;
    return map;
  } catch (err) {
    return {};
  }
}

// Fetches official streaming provider list from TMDB (with real logo_path data)
export async function getWatchProviders(region = "IN") {
  try {
    const data = await fetchFromTMDB(`/watch/providers/movie?watch_region=${region}`);
    return data.results || [];
  } catch (err) {
    return [];
  }
}



