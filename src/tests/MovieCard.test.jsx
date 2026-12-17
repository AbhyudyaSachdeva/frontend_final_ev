import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import MovieCard from "../components/MovieCard";

describe("MovieCard", () => {
  it("renders movie title, year, rating, and badge", () => {
    const movie = {
      id: 550,
      title: "Fight Club",
      release_date: "1999-10-15",
      vote_average: 8.43,
      poster_path: null,
    };

    render(
      <MemoryRouter>
        <MovieCard item={movie} mediaType="movie" />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Fight Club" })).toBeInTheDocument();
    expect(screen.getByText("1999")).toBeInTheDocument();
    expect(screen.getByText("★ 8.4")).toBeInTheDocument();
    expect(screen.getByText("MOVIE")).toBeInTheDocument();
  });

  it("renders TV SHOW badge for tv mediaType", () => {
    const show = {
      id: 1396,
      name: "Breaking Bad",
      first_air_date: "2008-01-20",
      vote_average: 8.9,
    };

    render(
      <MemoryRouter>
        <MovieCard item={show} mediaType="tv" />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Breaking Bad" })).toBeInTheDocument();
    expect(screen.getByText("TV SHOW")).toBeInTheDocument();
  });
});
