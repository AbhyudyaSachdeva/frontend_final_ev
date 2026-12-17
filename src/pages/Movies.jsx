import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  getTrendingMovies,
  getPopularMovies,
  getNowPlayingMovies,
  getUpcomingMovies,
  getTopRatedMovies,
  IMAGE_BASE_URL,
} from "../services/api";
import MovieSection from "../components/MovieSection";
import StatusMessage from "../components/StatusMessage";

function Movies() {
  const [data, setData] = useState({
    trending: [],
    popular: [],
    nowPlaying: [],
    upcoming: [],
    topRated: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const loadMovies = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [trending, popular, nowPlaying, upcoming, topRated] = await Promise.all([
        getTrendingMovies(),
        getPopularMovies(),
        getNowPlayingMovies(),
        getUpcomingMovies(),
        getTopRatedMovies(),
      ]);
      setData({ trending, popular, nowPlaying, upcoming, topRated });
    } catch {
      setError("Failed to load movies. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  if (loading) return <StatusMessage type="loading" />;
  if (error) return <StatusMessage type="error" message={error} onRetry={loadMovies} />;

  const featured = data.trending[0];

  return (
    <div className="movies-page">
      {featured && (
        <section className="featured">
          {featured.backdrop_path && (
            <img
              className="featured__backdrop"
              src={`${IMAGE_BASE_URL}/original${featured.backdrop_path}`}
              alt={featured.title}
            />
          )}
          <div className="featured__gradient" />
          <div className="featured__content">
            <div className="container">
              <div className="featured__inner">
                {featured.poster_path && (
                  <img
                    className="featured__poster"
                    src={`${IMAGE_BASE_URL}/w342${featured.poster_path}`}
                    alt={featured.title}
                  />
                )}
                <div className="featured__details">
                  <span className="featured__badge">🔥 #1 Trending Movie</span>
                  <h1 className="featured__title">{featured.title}</h1>
                  <div className="featured__meta">
                    <div className="featured__rating">
                      ★ {featured.vote_average?.toFixed(1)}
                      <span className="featured__rating-label"> / 10</span>
                    </div>
                  </div>
                  <p className="featured__overview">{featured.overview}</p>
                  <button className="btn-primary" onClick={() => navigate(`/movie/${featured.id}`)}>
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="container main-discovery">
        <MovieSection title="🔥 Trending Movies" movies={data.trending} mediaType="movie" />
        <MovieSection title="🎬 Popular Movies" movies={data.popular} mediaType="movie" />
        <MovieSection title="🎥 Now Playing" movies={data.nowPlaying} mediaType="movie" />
        <MovieSection title="📅 Upcoming Movies" movies={data.upcoming} mediaType="movie" />
        <MovieSection title="⭐ Top Rated Movies" movies={data.topRated} mediaType="movie" />
      </div>
    </div>
  );
}

export default Movies;
