import { useState, useEffect, useMemo, useCallback } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleItem } from "../store/watchlistSlice";
import {
  getMediaDetails,
  getCredits,
  getVideos,
  getItemWatchProviders,
  getSimilar,
  IMAGE_BASE_URL,
} from "../services/api";
import MovieSection from "../components/MovieSection";
import StatusMessage from "../components/StatusMessage";

function formatRuntime(minutes) {
  if (!minutes) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function getRuntimeText(item) {
  if (item.runtime) return formatRuntime(item.runtime);
  if (item.episode_run_time?.[0]) return formatRuntime(item.episode_run_time[0]);
  if (item.number_of_seasons) {
    const label = item.number_of_seasons > 1 ? "Seasons" : "Season";
    return `${item.number_of_seasons} ${label}`;
  }
  return null;
}

function formatDate(dateStr) {
  if (!dateStr) return "N/A";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const mediaType = pathname.startsWith("/tv/") ? "tv" : "movie";

  const [item, setItem] = useState(null);
  const [cast, setCast] = useState([]);
  const [videos, setVideos] = useState([]);
  const [providers, setProviders] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [showTrailer, setShowTrailer] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const dispatch = useDispatch();
  const watchlistItems = useSelector((state) => state.watchlist.items);
  const isInWatchlist = useMemo(
    () => watchlistItems.some((w) => w.id === Number(id) && w.media_type === mediaType),
    [watchlistItems, id, mediaType]
  );

  const loadDetails = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setShowTrailer(false);

      const [detailsData, creditsData, videosData, providersData, similarData] = await Promise.all([
        getMediaDetails(id, mediaType),
        getCredits(id, mediaType),
        getVideos(id, mediaType),
        getItemWatchProviders(id, mediaType),
        getSimilar(id, mediaType),
      ]);

      setItem(detailsData);
      setCast(creditsData.slice(0, 10));
      setVideos(videosData);
      setProviders(providersData);
      setSimilar(similarData);
    } catch {
      setError("Could not load details for this title. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [id, mediaType]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  const trailer = useMemo(() => {
    const yt = videos.filter((v) => v.site === "YouTube");
    return (
      yt.find((v) => v.type === "Trailer" && v.official) ||
      yt.find((v) => v.type === "Trailer") ||
      yt[0] ||
      null
    );
  }, [videos]);

  const watchProviders = useMemo(() => {
    const flatrate = providers?.flatrate || [];
    const buy = providers?.buy || [];
    return [
      ...flatrate,
      ...buy.filter((b) => !flatrate.some((f) => f.provider_id === b.provider_id)),
    ];
  }, [providers]);

  const handleWatchlistToggle = useCallback(() => {
    if (!item) return;
    dispatch(
      toggleItem({
        id: item.id,
        title: item.title || item.name,
        poster_path: item.poster_path,
        vote_average: item.vote_average,
        media_type: mediaType,
      })
    );
  }, [dispatch, item, mediaType]);

  if (loading) return <StatusMessage type="loading" />;
  if (error) return <StatusMessage type="error" message={error} onRetry={loadDetails} />;
  if (!item) return null;

  const title = item.title || item.name;
  const releaseDate = item.release_date || item.first_air_date;
  const runtimeText = getRuntimeText(item);

  const posterUrl = item.poster_path ? `${IMAGE_BASE_URL}/w500${item.poster_path}` : null;
  const backdropUrl = item.backdrop_path ? `${IMAGE_BASE_URL}/original${item.backdrop_path}` : null;

  return (
    <div className="details-page">
      {backdropUrl && (
        <div className="details-backdrop">
          <img className="details-backdrop__img" src={backdropUrl} alt={title} />
          <div className="details-backdrop__overlay" />
        </div>
      )}

      <div className="container details-content">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="details-main">
          {posterUrl ? (
            <img className="details-poster" src={posterUrl} alt={title} />
          ) : (
            <div className="details-poster movie-card__no-poster">No Poster</div>
          )}

          <div className="details-info">
            <span className={`details-type-tag ${mediaType === "tv" ? "badge-tv" : "badge-movie"}`}>
              {mediaType === "tv" ? "TV SERIES" : "MOVIE"}
            </span>
            <h1 className="details-title">{title}</h1>
            {item.tagline && <p className="details-tagline">&ldquo;{item.tagline}&rdquo;</p>}

            <div className="details-meta">
              <div className="details-rating">
                ★ {item.vote_average?.toFixed(1) || "N/A"}
                <span>({item.vote_count?.toLocaleString() || 0} votes)</span>
              </div>
              {runtimeText && <div><strong>Duration:</strong> {runtimeText}</div>}
              <div><strong>Released:</strong> {formatDate(releaseDate)}</div>
            </div>

            {item.genres?.length > 0 && (
              <div className="details-genres">
                {item.genres.map((genre) => (
                  <span key={genre.id} className="genre-tag">{genre.name}</span>
                ))}
              </div>
            )}

            <h2 className="details-overview-title">Overview</h2>
            <p className="details-overview">{item.overview || "No overview available for this title."}</p>

            <div className="details-actions">
              {trailer ? (
                <button className="btn-primary" onClick={() => setShowTrailer(true)}>
                  ▶ Watch Trailer
                </button>
              ) : (
                <button className="btn-disabled" disabled>
                  Trailer Unavailable
                </button>
              )}

              <button
                className={`btn-watchlist ${isInWatchlist ? "btn-watchlist--active" : ""}`}
                onClick={handleWatchlistToggle}
              >
                {isInWatchlist ? "✓ In Watchlist" : "+ Add to Watchlist"}
              </button>
            </div>

            {watchProviders.length > 0 && (
              <div>
                <h3 className="details-section-title">Where to Watch</h3>
                <div className="provider-badges-row">
                  {watchProviders.map((provider) => (
                    <div key={provider.provider_id} className="provider-badge-chip">
                      <img
                        src={`${IMAGE_BASE_URL}/w92${provider.logo_path}`}
                        alt={provider.provider_name}
                        className="provider-badge-img"
                      />
                      <span>{provider.provider_name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {cast.length > 0 && (
          <section>
            <h2 className="movie-section__title" style={{ marginBottom: "1rem" }}>Top Cast</h2>
            <div className="cast-grid">
              {cast.map((person) => (
                <div key={person.id} className="cast-card">
                  <div className="cast-card__img-wrapper">
                    {person.profile_path ? (
                      <img
                        src={`${IMAGE_BASE_URL}/w185${person.profile_path}`}
                        alt={person.name}
                        className="cast-card__img"
                        loading="lazy"
                      />
                    ) : (
                      <div className="cast-card__no-img">👤</div>
                    )}
                  </div>
                  <div className="cast-card__info">
                    <p className="cast-card__name">{person.name}</p>
                    <p className="cast-card__character">{person.character || "Role unspecified"}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {similar.length > 0 && (
          <MovieSection
            title={mediaType === "tv" ? "Similar TV Shows" : "Similar Movies"}
            movies={similar}
            mediaType={mediaType}
          />
        )}
      </div>

      {showTrailer && trailer && (
        <div className="trailer-modal-backdrop" onClick={() => setShowTrailer(false)}>
          <div className="trailer-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="trailer-modal-close" onClick={() => setShowTrailer(false)} aria-label="Close trailer">
              ✕
            </button>
            <h3 className="trailer-modal-title">{trailer.name || "Official Trailer"}</h3>
            <div className="trailer-iframe-wrapper">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                title={trailer.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDetails;
