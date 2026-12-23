import { createSlice } from "@reduxjs/toolkit";

// Which Browse page is showing: "home" | "tv" | "movies" | "new" | "mylist"
const uiSlice = createSlice({
  name: "ui",
  initialState: { page: "home" },
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
  },
});

export const { setPage } = uiSlice.actions;
export default uiSlice.reducer;
