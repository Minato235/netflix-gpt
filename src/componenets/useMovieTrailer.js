import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { api_options, tmdb_key_param } from "../util/constants";
import { addTradilerVideo } from "../util/moviesSlice";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!movieId) return;
    const getTrailer = async () => {
      try {
        const data = await fetch(
          "https://api.themoviedb.org/3/movie/" +
            movieId +
            "/videos?language=en-US" +
            tmdb_key_param,
          api_options
        );
        const json = await data.json();
        const videos = json.results || [];
        const trailer =
          videos.find((v) => v.type === "Trailer" && v.site === "YouTube") ||
          videos.find((v) => v.site === "YouTube") ||
          null;
        dispatch(addTradilerVideo(trailer));
      } catch (e) {
        dispatch(addTradilerVideo(null));
      }
    };
    getTrailer();
  }, [movieId, dispatch]);
};
export default useMovieTrailer;
