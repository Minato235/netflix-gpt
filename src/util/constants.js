export const netflixLogo =
  "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg";

export const logo =
  "https://occ-0-6247-2164.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABdpkabKqQAxyWzo6QW_ZnPz1IZLqlmNfK-t4L1VIeV1DY00JhLo_LMVFp936keDxj-V5UELAVJrU--iUUY2MaDxQSSO-0qw.png?r=e6e";

export const loginBg =
  "https://assets.nflxext.com/ffe/siteui/vlv3/fc164b4b-f085-44ee-bb7f-ec7df8539eff/d23a1608-7d90-4da1-93d6-bae2fe60a69b/IN-en-20230814-popsignuptwoweeks-perspective_alpha_website_large.jpg";

export const image_url = "https://image.tmdb.org/t/p/w500";

const tmdbBase = "https://api.themoviedb.org/3/movie";

// TMDB v3 "API Key" goes in .env as REACT_APP_TMDB_KEY
export const tmdb_key_param = "&api_key=" + process.env.REACT_APP_TMDB_KEY;

// Builds a full TMDB URL, e.g. tmdbUrl("/tv/popular")
export const tmdbUrl = (path) =>
  "https://api.themoviedb.org/3" +
  path +
  (path.includes("?") ? "" : "?language=en-US") +
  tmdb_key_param;

export const apiUrl = `${tmdbBase}/now_playing?language=en-US&page=1${tmdb_key_param}`;
export const popular_movies_api = `${tmdbBase}/popular?language=en-US&page=1${tmdb_key_param}`;
export const top_movies_api = `${tmdbBase}/top_rated?language=en-US&page=1${tmdb_key_param}`;

export const api_options = {
  method: "GET",
  headers: {
    accept: "application/json",
  },
};

// Only used in local dev. Never ship an OpenAI key in a browser build.
export const openai_key =
  process.env.NODE_ENV === "development"
    ? process.env.REACT_APP_OPENAI_KEY
    : undefined;
