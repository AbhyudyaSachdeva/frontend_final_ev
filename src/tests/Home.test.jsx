import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../pages/Home";
import * as api from "../services/api";

vi.mock("../services/api", () => ({
  IMAGE_BASE_URL: "https://image.tmdb.org/t/p",
  getTrendingMovies: vi.fn(),
  getPopularMovies: vi.fn(),
  getTopRatedMovies: vi.fn(),
  getPopularTVShows: vi.fn(),
  getTopRatedTVShows: vi.fn(),
  getWatchProviders: vi.fn(),
  searchMulti: vi.fn(),
}));

describe("Home", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders movie sections after API data loads", async () => {
    api.getTrendingMovies.mockResolvedValue([
      { id: 1, title: "Interstellar", vote_average: 8.6, release_date: "2014-11-07" },
    ]);
    api.getPopularMovies.mockResolvedValue([]);
    api.getTopRatedMovies.mockResolvedValue([]);
    api.getPopularTVShows.mockResolvedValue([]);
    api.getTopRatedTVShows.mockResolvedValue([]);
    api.getWatchProviders.mockResolvedValue([]);

    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: "Interstellar" })).toBeInTheDocument();
  });

  it("shows an error state when API calls fail", async () => {
    api.getTrendingMovies.mockRejectedValue(new Error("Network error"));

    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(await screen.findByText("Something went wrong")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Try Again" })).toBeInTheDocument();
  });
});
