import { useState, useEffect, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getPopularTVShows,
  getTopRatedTVShows,
  searchMulti,
  getWatchProviders,
  IMAGE_BASE_URL,
} from "../services/api";
import MovieSection from "../components/MovieSection";
import StatusMessage from "../components/StatusMessage";

const FEATURED_PROVIDERS = [
  { provider_id: 8, provider_name: "Netflix" },
  { provider_id: 119, provider_name: "Prime Video" },
  { provider_id: 337, provider_name: "Disney+" },
  { provider_id: 350, provider_name: "Apple TV+" },
  { provider_id: 122, provider_name: "JioHotstar" },
  { provider_id: 237, provider_name: "Sony LIV" },
  { provider_id: 232, provider_name: "ZEE5" },
];

function Home() {
  const [sections, setSections] = useState({
    trending: [],
    popular: [],
    topRated: [],
    popularTV: [],
    topRatedTV: [],
  });
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get("q") || "";
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);

  const navigate = useNavigate();

  const loadHomeData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [trending, popular, topRated, popularTV, topRatedTV, providerList] = await Promise.all([
        getTrendingMovies(),
        getPopularMovies(),
        getTopRatedMovies(),
        getPopularTVShows(),
        getTopRatedTVShows(),
        getWatchProviders("IN"),
      ]);

      setSections({ trending, popular, topRated, popularTV, topRatedTV });

      const mergedProviders = FEATURED_PROVIDERS.map(
        (fallback) => providerList.find((p) => p.provider_id === fallback.provider_id) || fallback
      );
      setProviders(mergedProviders);
    } catch {
      setError("Failed to load content. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHomeData();
  }, [loadHomeData]);

  useEffect(() => {
    let cancelled = false;

    async function runSearch() {
      if (!queryParam.trim()) {
        setSearchResults([]);
        return;
      }
      try {
        setSearching(true);
        const results = await searchMulti(queryParam);
        if (!cancelled) setSearchResults(results);
      } catch {
        if (!cancelled) setSearchResults([]);
      } finally {
        if (!cancelled) setSearching(false);
      }
    }

    runSearch();
    return () => {
      cancelled = true;
    };
  }, [queryParam]);

  const handleClearSearch = useCallback(() => {
    setSearchParams({});
    setSearchResults([]);
  }, [setSearchParams]);

  if (loading) return <StatusMessage type="loading" />;
  if (error) return <StatusMessage type="error" message={error} onRetry={loadHomeData} />;

  const isSearching = Boolean(queryParam.trim());
  const featured = sections.trending[0];

  if (isSearching) {
    let searchStatusText = "No movies or TV shows matched your search.";
    if (searching) {
      searchStatusText = "Searching...";
    } else if (searchResults.length > 0) {
      searchStatusText = `Found ${searchResults.length} matching titles`;
    }

    return (
      <div className="container search-results-container">
        <div className="search-results-header">
          <h2>Search Results for &ldquo;{queryParam}&rdquo;</h2>
          <p>{searchStatusText}</p>
          <button className="btn-secondary" onClick={handleClearSearch}>
            ← Back to Home
          </button>
        </div>
        {!searching && <MovieSection title="Results" movies={searchResults} />}
      </div>
    );
  }

  return (
    <div className="home-page">
      {featured?.backdrop_path && (
        <section className="featured">
          <img
            className="featured__backdrop"
            src={`${IMAGE_BASE_URL}/original${featured.backdrop_path}`}
            alt={featured.title}
          />
          <div className="featured__gradient" />
          <div className="featured__content">
            <div className="container">
              <div className="featured__inner">
                <div className="featured__details">
                  <span className="featured__badge">🔥 Trending Now</span>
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
        {providers.length > 0 && (
          <section className="provider-section">
            <div className="movie-section__header">
              <div className="movie-section__title-group">
                <div className="movie-section__accent" />
                <h2 className="movie-section__title">Browse by Platform</h2>
              </div>
            </div>
            <div className="provider-grid">
              {providers.map((provider) => (
                <button
                  key={provider.provider_id}
                  type="button"
                  className="provider-card"
                  onClick={() =>
                    navigate(`/provider/${provider.provider_id}?name=${encodeURIComponent(provider.provider_name)}`)
                  }
                  title={provider.provider_name}
                >
                  {provider.logo_path ? (
                    <img
                      src={`${IMAGE_BASE_URL}/w92${provider.logo_path}`}
                      alt={provider.provider_name}
                      className="provider-card__logo"
                      loading="lazy"
                    />
                  ) : (
                    <span className="provider-card__name">{provider.provider_name}</span>
                  )}
                </button>
              ))}
            </div>
          </section>
        )}

        <MovieSection title="🔥 Trending Movies" movies={sections.trending} viewAllLink="/movies" mediaType="movie" />
        <MovieSection title="🎬 Popular Movies" movies={sections.popular} viewAllLink="/movies" mediaType="movie" />
        <MovieSection title="⭐ Top Rated Movies" movies={sections.topRated} viewAllLink="/movies" mediaType="movie" />
        <MovieSection title="📺 Popular TV Shows" movies={sections.popularTV} viewAllLink="/tv-shows" mediaType="tv" />
        <MovieSection title="🏆 Top Rated TV Shows" movies={sections.topRatedTV} viewAllLink="/tv-shows" mediaType="tv" />
      </div>
    </div>
  );
}

export default Home;
