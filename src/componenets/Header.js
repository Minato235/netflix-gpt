import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { addUser, removeUser } from "../util/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { logo, netflixLogo } from "../util/constants";
import { toggleGptSearch } from "../util/gptSlice";
import { setPage } from "../util/uiSlice";

const navLinks = [
  { label: "Home", page: "home" },
  { label: "TV Shows", page: "tv" },
  { label: "Movies", page: "movies" },
  { label: "New & Popular", page: "new" },
  { label: "My List", page: "mylist" },
];

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  const showGptSearch = useSelector((state) => state.gpt.showGptSearch);
  const currentPage = useSelector((state) => state.ui.page);
  const [scrolled, setScrolled] = useState(false);

  const handleSignOut = () => {
    signOut(auth).catch(() => {});
  };

  const goTo = (page) => {
    if (showGptSearch) dispatch(toggleGptSearch());
    dispatch(setPage(page));
  };
  const handleHome = () => goTo("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName } = user;
        dispatch(addUser({ uid, email, displayName }));
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, [dispatch, navigate]);

  if (!user) {
    return (
      <header className="absolute top-0 left-0 z-20 w-full px-6 md:px-36 py-6">
        <img className="w-28 md:w-44" src={netflixLogo} alt="Netflix" />
      </header>
    );
  }

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-colors duration-500 ${
        scrolled || showGptSearch
          ? "bg-netflix-black"
          : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-14 h-16 md:h-[68px]">
        <div className="flex items-center gap-6 md:gap-10">
          <img
            className="w-24 md:w-28 cursor-pointer"
            src={netflixLogo}
            alt="Netflix"
            onClick={handleHome}
          />
          <nav className="hidden lg:flex items-center gap-5 text-sm">
            {navLinks.map(({ label, page }) => {
              const active = page === currentPage && !showGptSearch;
              return (
                <button
                  key={page}
                  onClick={() => goTo(page)}
                  aria-current={active ? "page" : undefined}
                  className={`select-none transition-colors ${
                    active
                      ? "font-semibold text-white cursor-default"
                      : "text-gray-300 hover:text-gray-400"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="relative group/browse lg:hidden">
            <button className="flex items-center gap-1.5 text-sm font-medium select-none">
              Browse
              <span className="border-x-[5px] border-t-[5px] border-x-transparent border-t-white" />
            </button>
            <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-4 opacity-0 transition-opacity group-hover/browse:visible group-hover/browse:opacity-100 group-focus-within/browse:visible group-focus-within/browse:opacity-100">
              <ul className="w-52 border-t-2 border-white bg-black/95 py-2 text-center text-sm">
                {navLinks.map(({ label, page }) => (
                  <li key={page}>
                    <button
                      onClick={() => goTo(page)}
                      className={`w-full py-3 hover:bg-white/10 ${
                        page === currentPage && !showGptSearch
                          ? "font-semibold text-white"
                          : "text-gray-300"
                      }`}
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <button
            onClick={() => dispatch(toggleGptSearch())}
            className={`flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium transition-colors ${
              showGptSearch
                ? "bg-white text-black hover:bg-gray-200"
                : "bg-netflix-red text-white hover:bg-netflix-redHover"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
            <span className="hidden sm:inline">
              {showGptSearch ? "Back to Home" : "Netflix GPT"}
            </span>
          </button>

          <div className="relative group">
            <button className="flex items-center gap-2">
              <img className="h-8 w-8 rounded" src={logo} alt="Profile" />
              <span className="hidden sm:block border-x-4 border-t-4 border-x-transparent border-t-white transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute right-0 top-full pt-4 opacity-0 transition-opacity duration-200 group-hover:visible group-hover:opacity-100">
              <div className="w-56 border border-gray-700 bg-black/95 text-sm">
                <div className="flex items-center gap-3 px-4 py-3">
                  <img className="h-8 w-8 rounded" src={logo} alt="" />
                  <span className="truncate text-gray-300">
                    {user.displayName || user.email}
                  </span>
                </div>
                <button
                  onClick={handleSignOut}
                  className="w-full border-t border-gray-700 px-4 py-3 text-center hover:underline"
                >
                  Sign out of Netflix
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Header;
