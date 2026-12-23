import { useDispatch, useSelector } from "react-redux";
import { image_url } from "../util/constants";
import { toggleMyList } from "../util/myListSlice";

const MyListButton = ({ movie }) => {
  const dispatch = useDispatch();
  const inList = useSelector((store) =>
    store.myList.some((m) => m.id === movie.id)
  );
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        dispatch(toggleMyList(movie));
      }}
      aria-label={inList ? "Remove from My List" : "Add to My List"}
      title={inList ? "Remove from My List" : "Add to My List"}
      className={`pointer-events-auto flex h-7 w-7 md:h-8 md:w-8 items-center justify-center rounded-full border-2 transition ${
        inList
          ? "border-white bg-white text-black"
          : "border-gray-300 bg-black/60 text-white hover:border-white"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {inList ? <path d="M5 12l5 5 9-10" /> : <path d="M12 5v14M5 12h14" />}
      </svg>
    </button>
  );
};

const MovieCards = ({ movie, rank, fluid = false }) => {
  if (!movie) return null;
  const {
    title,
    name,
    backdrop_path,
    poster_path,
    vote_average,
    release_date,
    first_air_date,
  } = movie;
  const label = title || name;
  const date = release_date || first_air_date;
  const year = date ? date.slice(0, 4) : "";

  // Top 10 row: big outlined number with a portrait poster, like Netflix.
  if (rank) {
    if (!poster_path) return null;
    return (
      <div className="group relative flex h-36 md:h-52 flex-shrink-0 items-end">
        <span className="text-outline -mr-4 select-none text-[7rem] md:text-[11rem] font-black leading-[0.8]">
          {rank}
        </span>
        <div className="relative h-full transition-transform duration-300 group-hover:scale-105">
          <img
            src={image_url + poster_path}
            alt={label}
            loading="lazy"
            className="h-full w-24 md:w-36 rounded object-cover"
          />
          <div className="absolute right-1.5 top-1.5 opacity-0 transition-opacity group-hover:opacity-100">
            <MyListButton movie={movie} />
          </div>
        </div>
      </div>
    );
  }

  const img = backdrop_path || poster_path;
  if (!img) return null;

  return (
    <div
      className={`group relative cursor-pointer transition-transform duration-300 hover:z-20 hover:scale-110 ${
        fluid ? "w-full" : "w-44 md:w-64 flex-shrink-0"
      }`}
    >
      <div className="aspect-video overflow-hidden rounded bg-neutral-800">
        <img
          src={image_url + img}
          alt={label}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end rounded bg-gradient-to-t from-black/90 via-black/10 to-transparent p-2 md:p-3">
        <div className="flex items-end justify-between gap-2">
          <p className="text-sm md:text-base font-bold leading-tight line-clamp-2 drop-shadow">
            {label}
          </p>
          <div className="opacity-0 transition-opacity group-hover:opacity-100">
            <MyListButton movie={movie} />
          </div>
        </div>
        <div className="mt-1 hidden items-center gap-2 text-xs text-gray-300 group-hover:flex">
          {vote_average > 0 && (
            <span className="font-semibold text-green-400">
              {Math.round(vote_average * 10)}% Match
            </span>
          )}
          {year && <span>{year}</span>}
          <span className="rounded border border-gray-400 px-1">HD</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCards;
