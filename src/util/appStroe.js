import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./userSlice";
import movieReducers from "./moviesSlice";
import getReducer from "./gptSlice";
import uiReducer from "./uiSlice";
import myListReducer, { saveMyList } from "./myListSlice";

const appStore = configureStore({
  reducer: {
    user: userSlice,
    movies: movieReducers,
    gpt: getReducer,
    ui: uiReducer,
    myList: myListReducer,
  },
});

let lastMyList = appStore.getState().myList;
appStore.subscribe(() => {
  const { myList } = appStore.getState();
  if (myList !== lastMyList) {
    lastMyList = myList;
    saveMyList(myList);
  }
});

export default appStore;
