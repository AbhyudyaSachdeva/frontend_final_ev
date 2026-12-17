import { describe, it, expect, beforeEach } from "vitest";
import watchlistReducer, {
  addItem,
  removeItem,
  toggleItem,
  clearWatchlist,
} from "../store/watchlistSlice";

const sampleMovie = { id: 101, title: "Inception", media_type: "movie" };
const sampleShow = { id: 202, title: "Dark", media_type: "tv" };

describe("watchlistSlice", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("adds an item without creating duplicates", () => {
    let state = watchlistReducer({ items: [] }, addItem(sampleMovie));
    state = watchlistReducer(state, addItem(sampleMovie));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].title).toBe("Inception");
  });

  it("toggles an item on and off", () => {
    let state = watchlistReducer({ items: [] }, toggleItem(sampleMovie));
    expect(state.items).toHaveLength(1);

    state = watchlistReducer(state, toggleItem(sampleMovie));
    expect(state.items).toHaveLength(0);
  });

  it("removes a specific item and clears the list", () => {
    let state = watchlistReducer({ items: [sampleMovie, sampleShow] }, removeItem({ id: 101, media_type: "movie" }));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe(202);

    state = watchlistReducer(state, clearWatchlist());
    expect(state.items).toHaveLength(0);
  });
});
