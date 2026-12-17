import { useState, useEffect, useCallback } from "react";
import { getTrendingTVShows, getPopularTVShows, getTopRatedTVShows } from "../services/api";
import MovieSection from "../components/MovieSection";
import StatusMessage from "../components/StatusMessage";

function TVShows() {
  const [shows, setShows] = useState({ trending: [], popular: [], topRated: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadShows = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [trending, popular, topRated] = await Promise.all([
        getTrendingTVShows(),
        getPopularTVShows(),
        getTopRatedTVShows(),
      ]);
      setShows({ trending, popular, topRated });
    } catch {
      setError("Failed to load TV shows. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadShows();
  }, [loadShows]);

  if (loading) return <StatusMessage type="loading" />;
  if (error) return <StatusMessage type="error" message={error} onRetry={loadShows} />;

  return (
    <div className="container main-discovery" style={{ paddingTop: "var(--space-2xl)" }}>
      <MovieSection title="🔥 Trending TV Shows" movies={shows.trending} mediaType="tv" />
      <MovieSection title="📺 Popular TV Shows" movies={shows.popular} mediaType="tv" />
      <MovieSection title="⭐ Top Rated TV Shows" movies={shows.topRated} mediaType="tv" />
    </div>
  );
}

export default TVShows;
