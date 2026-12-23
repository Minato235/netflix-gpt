import { useRef } from "react";
import MovieCards from "./movieCards";

const Arrow = ({ dir, onClick }) => (
  <button
    onClick={onClick}
    aria-label={dir === "left" ? "Scroll left" : "Scroll right"}
    className={`absolute top-0 bottom-0 z-30 hidden w-10 md:w-14 items-center justify-center bg-black/50 text-white opacity-0 transition-opacity group-hover/row:opacity-100 hover:bg-black/70 md:flex ${
      dir === "left" ? "left-0" : "right-0"
    }`}
  >
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="3">
      <path
        d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

const MovieList = ({ title, movies, ranked = false }) => {
  const rowRef = useRef(null);
  if (!movies || movies.length === 0) return null;

  const scroll = (dir) => {
    const row = rowRef.current;
    if (!row) return;
    const amount = row.clientWidth * 0.8;
    row.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  const list = ranked ? movies.slice(0, 10) : movies;

  return (
    <section className="relative mb-6 md:mb-10">
      <h2 className="mb-2 px-4 md:px-14 text-lg md:text-2xl font-bold text-gray-100">
        {title}
      </h2>
      <div className="group/row relative">
        <Arrow dir="left" onClick={() => scroll("left")} />
        <div
          ref={rowRef}
          className={`no-scrollbar flex overflow-x-auto overflow-y-visible px-4 md:px-14 py-4 ${
            ranked ? "gap-4" : "gap-2"
          }`}
        >
          {list.map((movie, i) => (
            <MovieCards
              key={movie.id}
              movie={movie}
              rank={ranked ? i + 1 : undefined}
            />
          ))}
        </div>
        <Arrow dir="right" onClick={() => scroll("right")} />
      </div>
    </section>
  );
};

export default MovieList;
