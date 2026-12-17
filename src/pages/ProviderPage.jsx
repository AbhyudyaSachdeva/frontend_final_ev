import { useState, useEffect, useCallback } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { getContentByProvider } from "../services/api";
import MovieCard from "../components/MovieCard";
import StatusMessage from "../components/StatusMessage";

function ProviderPage() {
  const { providerId } = useParams();
  const [searchParams] = useSearchParams();
  const providerName = searchParams.get("name") || "Streaming Provider";
  const navigate = useNavigate();

  const [mediaType, setMediaType] = useState("movie");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadContent = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const results = await getContentByProvider(providerId, mediaType);
      setItems(results);
    } catch {
      setError(`Could not load titles for ${providerName}. Please try again.`);
    } finally {
      setLoading(false);
    }
  }, [providerId, mediaType, providerName]);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  return (
    <div className="provider-page container">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back to Home
      </button>

      <div className="provider-page__header">
        <div className="provider-page__badge">STREAMING PLATFORM</div>
        <h1 className="provider-page__title">Available on {providerName}</h1>
        <p className="provider-page__subtitle">
          Explore popular {mediaType === "movie" ? "movies" : "TV shows"} streaming on {providerName}.
        </p>

        <div className="provider-page__tabs">
          <button
            className={`tab-btn ${mediaType === "movie" ? "active" : ""}`}
            onClick={() => setMediaType("movie")}
          >
            🎬 Movies
          </button>
          <button
            className={`tab-btn ${mediaType === "tv" ? "active" : ""}`}
            onClick={() => setMediaType("tv")}
          >
            📺 TV Shows
          </button>
        </div>
      </div>

      {loading ? (
        <StatusMessage type="loading" />
      ) : error ? (
        <StatusMessage type="error" message={error} onRetry={loadContent} />
      ) : items.length === 0 ? (
        <StatusMessage type="empty" message={`No titles found for ${providerName} in this category.`} />
      ) : (
        <div className="provider-grid-layout">
          {items.map((item) => (
            <MovieCard key={item.id} item={item} mediaType={mediaType} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProviderPage;
