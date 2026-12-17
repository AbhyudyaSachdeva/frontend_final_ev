import { useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import MovieCard from "./MovieCard";

function MovieSection({ title, movies, viewAllLink, mediaType }) {
  const rowRef = useRef(null);

  const scroll = useCallback((direction) => {
    if (!rowRef.current) return;
    const amount = rowRef.current.clientWidth * 0.75;
    rowRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  }, []);

  return (
    <section className="movie-section">
      <div className="movie-section__header">
        <div className="movie-section__title-group">
          <div className="movie-section__accent" />
          <h2 className="movie-section__title">{title}</h2>
        </div>

        <div className="movie-section__controls">
          {viewAllLink && (
            <Link to={viewAllLink} className="movie-section__view-all">
              View All →
            </Link>
          )}
          <div className="movie-section__arrows">
            <button type="button" className="carousel-arrow" onClick={() => scroll("left")} aria-label="Scroll left">
              ❮
            </button>
            <button type="button" className="carousel-arrow" onClick={() => scroll("right")} aria-label="Scroll right">
              ❯
            </button>
          </div>
        </div>
      </div>

      {!movies || movies.length === 0 ? (
        <p style={{ color: "var(--color-text-dim)", padding: "1rem 0" }}>
          No content available.
        </p>
      ) : (
        <div className="movie-section__carousel" ref={rowRef}>
          {movies.map((item) => (
            <MovieCard key={item.id} item={item} mediaType={mediaType} />
          ))}
        </div>
      )}
    </section>
  );
}

export default MovieSection;
