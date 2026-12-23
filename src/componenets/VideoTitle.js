const VideoTitle = ({ title, overview }) => {
  return (
    <div className="absolute inset-0 z-10 flex flex-col justify-center px-4 md:px-14 pt-16 text-white">
      <div className="max-w-xl">
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-[0.3em] text-gray-200">
          <span className="text-2xl font-black text-netflix-red tracking-normal">N</span>
          FILM
        </p>
        <h1 className="text-3xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
          {title}
        </h1>
        <p className="mt-4 hidden md:block text-lg leading-snug text-gray-100 drop-shadow line-clamp-3">
          {overview}
        </p>
        <div className="mt-6 flex gap-3">
          <button
            className="flex items-center gap-2 rounded bg-white px-5 md:px-8 py-2 md:py-2.5 text-base md:text-xl font-semibold text-black transition hover:bg-white/75"
            aria-label="Play"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 md:h-7 md:w-7" fill="currentColor">
              <path d="M6 4l15 8-15 8z" />
            </svg>
            Play
          </button>
          <button
            className="flex items-center gap-2 rounded bg-gray-500/70 px-5 md:px-8 py-2 md:py-2.5 text-base md:text-xl font-semibold text-white transition hover:bg-gray-500/50"
            aria-label="More Info"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 md:h-7 md:w-7" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-5M12 8h.01" strokeLinecap="round" />
            </svg>
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoTitle;
