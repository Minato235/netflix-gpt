import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "netflixGptMyList";

export const loadMyList = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const saveMyList = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage full or blocked: keep the list in memory only.
  }
};

const myListSlice = createSlice({
  name: "myList",
  initialState: loadMyList(),
  reducers: {
    toggleMyList: (state, action) => {
      const item = action.payload;
      const index = state.findIndex((m) => m.id === item.id);
      if (index >= 0) {
        state.splice(index, 1);
      } else {
        const {
          id,
          title,
          name,
          backdrop_path,
          poster_path,
          vote_average,
          release_date,
          first_air_date,
        } = item;
        state.unshift({
          id,
          title,
          name,
          backdrop_path,
          poster_path,
          vote_average,
          release_date,
          first_air_date,
        });
      }
    },
  },
});

export const { toggleMyList } = myListSlice.actions;
export default myListSlice.reducer;
