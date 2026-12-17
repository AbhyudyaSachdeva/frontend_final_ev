import { memo } from "react";
import { useNavigate } from "react-router-dom";
import { IMAGE_BASE_URL } from "../services/api";

const MovieCard = memo(function MovieCard({ item, mediaType }) {
  const navigate = useNavigate();
  if (!item) return null;

  const isTV = mediaType === "tv" || item.media_type === "tv" || (!item.title && Boolean(item.name));
  const title = item.title || item.name || "Untitled";
  const year = (item.release_date || item.first_air_date || "").split("-")[0] || "N/A";
  const rating = item.vote_average ? item.vote_average.toFixed(1) : "N/A";
  const posterUrl = item.poster_path ? `${IMAGE_BASE_URL}/w342${item.poster_path}` : null;
  const detailPath = `/${isTV ? "tv" : "movie"}/${item.id}`;

  return (
    <article
      className="movie-card"
      onClick={() => navigate(detailPath)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && navigate(detailPath)}
    >
      <div className="movie-card__poster-wrapper">
        {posterUrl ? (
          <img className="movie-card__poster" src={posterUrl} alt={title} loading="lazy" />
        ) : (
          <div className="movie-card__no-poster">
            <span>🎬</span>
            <p>{title}</p>
          </div>
        )}

        <span className={`movie-card__badge ${isTV ? "badge-tv" : "badge-movie"}`}>
          {isTV ? "TV SHOW" : "MOVIE"}
        </span>

        <div className="movie-card__rating">★ {rating}</div>
      </div>

      <div className="movie-card__info">
        <h3 className="movie-card__title" title={title}>{title}</h3>
        <p className="movie-card__year">{year}</p>
      </div>
    </article>
  );
});

export default MovieCard;
