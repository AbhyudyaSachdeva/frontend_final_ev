import { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeItem, clearWatchlist } from "../store/watchlistSlice";
import { IMAGE_BASE_URL } from "../services/api";

const WATCHLIST_FILTERS = [
  { id: "all", label: "All" },
  { id: "movie", label: "Movies" },
  { id: "tv", label: "TV Shows" },
];

function Watchlist() {
  const [filter, setFilter] = useState("all");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.watchlist.items);

  const filteredItems = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((item) => (item.media_type || "movie") === filter);
  }, [items, filter]);

  function handleClear() {
    if (window.confirm("Remove all items from your watchlist?")) {
      dispatch(clearWatchlist());
    }
  }

  return (
    <div className="container main-discovery" style={{ paddingTop: "var(--space-2xl)" }}>
      <div className="watchlist-header">
        <h1 className="movie-section__title">🎬 My Watchlist ({items.length})</h1>

        {items.length > 0 && (
          <div className="watchlist-controls">
            <div className="provider-page__tabs">
              {WATCHLIST_FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  className={`tab-btn ${filter === tab.id ? "active" : ""}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button className="btn-secondary" onClick={handleClear}>
              Clear All
            </button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="watchlist-empty">
          <div style={{ fontSize: "3.5rem" }} aria-hidden="true">📋</div>
          <h2>Your watchlist is empty</h2>
          <p style={{ color: "var(--color-text-muted)" }}>
            Open any movie or TV show and click &ldquo;Add to Watchlist&rdquo; to save it here.
          </p>
          <button className="btn-primary" onClick={() => navigate("/")}>
            Discover Titles
          </button>
        </div>
      ) : filteredItems.length === 0 ? (
        <p style={{ color: "var(--color-text-muted)" }}>
          No items match the selected filter.
        </p>
      ) : (
        <div className="watchlist-grid">
          {filteredItems.map((item) => {
            const title = item.title || item.name;
            const mediaType = item.media_type || "movie";
            const detailPath = `/${mediaType === "tv" ? "tv" : "movie"}/${item.id}`;

            return (
              <article key={`${item.id}-${mediaType}`} className="watchlist-card">
                <div className="watchlist-card__poster" onClick={() => navigate(detailPath)}>
                  {item.poster_path ? (
                    <img src={`${IMAGE_BASE_URL}/w342${item.poster_path}`} alt={title} loading="lazy" />
                  ) : (
                    <div className="watchlist-card__no-poster">🎬</div>
                  )}
                  <span className={`movie-card__badge ${mediaType === "tv" ? "badge-tv" : "badge-movie"}`}>
                    {mediaType === "tv" ? "TV" : "MOVIE"}
                  </span>
                </div>

                <div className="watchlist-card__info">
                  <h3 className="watchlist-card__title" onClick={() => navigate(detailPath)}>
                    {title}
                  </h3>
                  <p className="watchlist-card__rating">★ {item.vote_average?.toFixed(1) || "N/A"}</p>
                  <button
                    className="btn-remove"
                    onClick={() => dispatch(removeItem({ id: item.id, media_type: mediaType }))}
                  >
                    Remove
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Watchlist;
