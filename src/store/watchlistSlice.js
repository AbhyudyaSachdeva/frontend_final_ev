import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "flicksy-redux-watchlist";

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveToStorage(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

const isSameItem = (item, payload) =>
  item.id === payload.id && item.media_type === payload.media_type;

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState: {
    items: loadFromStorage(),
  },
  reducers: {
    addItem(state, action) {
      if (!state.items.some((item) => isSameItem(item, action.payload))) {
        state.items.push({ ...action.payload, addedAt: Date.now() });
        saveToStorage(state.items);
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter((item) => !isSameItem(item, action.payload));
      saveToStorage(state.items);
    },
    toggleItem(state, action) {
      const index = state.items.findIndex((item) => isSameItem(item, action.payload));
      if (index !== -1) {
        state.items.splice(index, 1);
      } else {
        state.items.push({ ...action.payload, addedAt: Date.now() });
      }
      saveToStorage(state.items);
    },
    clearWatchlist(state) {
      state.items = [];
      saveToStorage([]);
    },
  },
});

export const { addItem, removeItem, toggleItem, clearWatchlist } = watchlistSlice.actions;
export default watchlistSlice.reducer;
