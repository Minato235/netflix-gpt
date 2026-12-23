import { useSelector } from "react-redux";
import MovieList from "./movieList";
import MovieCards from "./movieCards";
import useTmdb from "./useTmdb";

const TmdbRow = ({ title, path, ranked }) => {
  const results = useTmdb(path);
  return <MovieList title={title} movies={results} ranked={ranked} />;
};

const PageShell = ({ title, children }) => (
  <div className="min-h-screen bg-netflix-black pt-24 md:pt-28">
    <h1 className="mb-6 px-4 md:px-14 text-3xl md:text-4xl font-bold">
      {title}
    </h1>
    {children}
  </div>
);

export const TvShowsPage = () => (
  <PageShell title="TV Shows">
    <TmdbRow title="Popular TV Shows" path="/tv/popular" />
    <TmdbRow title="Top 10 TV Shows Today" path="/trending/tv/day" ranked />
    <TmdbRow title="Critically Acclaimed TV" path="/tv/top_rated" />
    <TmdbRow title="Airing Today" path="/tv/airing_today" />
    <TmdbRow title="On The Air This Week" path="/tv/on_the_air" />
  </PageShell>
);

export const MoviesPage = () => (
  <PageShell title="Movies">
    <TmdbRow title="Popular Movies" path="/movie/popular" />
    <TmdbRow title="Top 10 Movies Today" path="/trending/movie/day" ranked />
    <TmdbRow title="Now in Cinemas" path="/movie/now_playing" />
    <TmdbRow title="Critically Acclaimed Movies" path="/movie/top_rated" />
    <TmdbRow title="Coming Soon" path="/movie/upcoming" />
  </PageShell>
);

export const NewPopularPage = () => (
  <PageShell title="New & Popular">
    <TmdbRow title="Trending This Week" path="/trending/all/week" />
    <TmdbRow title="Top 10 Today" path="/trending/all/day" ranked />
    <TmdbRow title="Coming Soon" path="/movie/upcoming" />
    <TmdbRow title="New on TV" path="/tv/on_the_air" />
  </PageShell>
);

export const MyListPage = () => {
  const myList = useSelector((store) => store.myList);
  return (
    <PageShell title="My List">
      {myList.length === 0 ? (
        <p className="px-4 md:px-14 text-lg text-gray-400">
          You haven't added anything yet. Hover a title and press{" "}
          <span className="font-bold text-white">+</span> to add it here.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-2 gap-y-8 px-4 md:px-14 pb-16">
          {myList.map((movie) => (
            <MovieCards key={movie.id} movie={movie} fluid />
          ))}
        </div>
      )}
    </PageShell>
  );
};
