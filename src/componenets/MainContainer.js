import { useMemo } from "react";
import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";

const MainContainer = () => {
  const movies = useSelector((store) => store.movies.nowPlayingMovie);

  // Pick one random movie per page load, not on every render.
  const movie = useMemo(() => {
    if (!movies || movies.length === 0) return null;
    return movies[Math.floor(Math.random() * movies.length)];
  }, [movies]);

  if (!movie) {
    return <div className="h-[56.25vw] max-h-screen w-full bg-netflix-black" />;
  }

  const { original_title, title, overview, id, backdrop_path } = movie;

  return (
    <section className="relative h-[56.25vw] max-h-screen min-h-[420px] w-full overflow-hidden">
      <VideoBackground movieId={id} backdrop={backdrop_path} />
      <VideoTitle title={title || original_title} overview={overview} />
    </section>
  );
};
export default MainContainer;
