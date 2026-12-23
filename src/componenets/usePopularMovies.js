import { useDispatch } from "react-redux";
import { popular_movies_api, api_options } from "../util/constants";
import { addPopularMovies } from "../util/moviesSlice";
import { useEffect } from "react";

const usePopularMovies = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const getPopularMovies = async () => {
      const data = await fetch(popular_movies_api, api_options);
      const json = await data.json();
      dispatch(addPopularMovies(json.results));
    };
    getPopularMovies();
  }, [dispatch]);
};
export default usePopularMovies;
