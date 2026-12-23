import { useEffect } from "react";
import { useSelector } from "react-redux";
import Header from "./Header";
import useNowPlayingMovie from "./useNowPlayingMovies";
import usePopularMovies from "./usePopularMovies";
import useTopRatedMovies from "./useTopRatedMovies";
import GptSearch from "./GptSearch";
import MainContainer from "./MainContainer";
import SecondryContainer from "./Main2ndryContainer";
import {
  TvShowsPage,
  MoviesPage,
  NewPopularPage,
  MyListPage,
} from "./BrowsePages";

const pages = {
  tv: TvShowsPage,
  movies: MoviesPage,
  new: NewPopularPage,
  mylist: MyListPage,
};

const Browse = () => {
  const showGptSearch = useSelector((store) => store.gpt.showGptSearch);
  const page = useSelector((store) => store.ui.page);

  useNowPlayingMovie();
  usePopularMovies();
  useTopRatedMovies();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, showGptSearch]);

  const Page = pages[page];

  return (
    <div className="bg-netflix-black">
      <Header />
      {showGptSearch ? (
        <GptSearch />
      ) : Page ? (
        <Page />
      ) : (
        <>
          <MainContainer />
          <SecondryContainer />
        </>
      )}
    </div>
  );
};
export default Browse;
