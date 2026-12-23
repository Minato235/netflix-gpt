import MovieList from "./movieList";
import { useSelector } from "react-redux";

const footerLinks = [
  "Audio Description",
  "Help Centre",
  "Gift Cards",
  "Media Centre",
  "Investor Relations",
  "Jobs",
  "Terms of Use",
  "Privacy",
  "Legal Notices",
  "Cookie Preferences",
  "Corporate Information",
  "Contact Us",
];

const SecondryContainer = () => {
  const movies = useSelector((store) => store.movies);
  const topRated = movies.addTopMovies;

  return (
    <div className="relative z-20 -mt-16 md:-mt-40 bg-netflix-black md:bg-transparent">
      <MovieList title="Popular on Netflix" movies={movies.addPopularMovies} />
      <MovieList title="Top 10 Movies Today" movies={topRated} ranked />
      <MovieList title="New Releases" movies={movies.nowPlayingMovie} />
      <MovieList title="Critically Acclaimed" movies={topRated?.slice(10)} />

      <footer className="mx-auto max-w-5xl px-4 md:px-14 py-12 text-sm text-gray-500">
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {footerLinks.map((link) => (
            <li key={link} className="cursor-pointer hover:underline">
              {link}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs">© Netflix GPT. Built for learning.</p>
      </footer>
    </div>
  );
};
export default SecondryContainer;
