import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import useMovieTrailer from "./useMovieTrailer";

const backdropUrl = "https://image.tmdb.org/t/p/original";

const VideoBackground = ({ movieId, backdrop }) => {
  const trailerVideo = useSelector((store) => store.movies?.trailerVideo);
  const iframeRef = useRef(null);
  const [muted, setMuted] = useState(true);
  useMovieTrailer(movieId);

  const toggleMute = () => {
    const command = muted ? "unMute" : "mute";
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func: command, args: [] }),
      "https://www.youtube.com"
    );
    setMuted(!muted);
  };

  const key = trailerVideo?.key;

  return (
    <div className="absolute inset-0 bg-black">
      {backdrop && (
        <img
          src={backdropUrl + backdrop}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {key && (
        <iframe
          ref={iframeRef}
          key={key}
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.35]"
          src={`https://www.youtube.com/embed/${key}?autoplay=1&mute=1&controls=0&loop=1&playlist=${key}&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&playsinline=1&enablejsapi=1`}
          title="Trailer"
          allow="autoplay; encrypted-media; picture-in-picture"
        />
      )}

      {/* Netflix-style shading: dark on the left and fading into the page at the bottom */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-netflix-black via-netflix-black/60 to-transparent" />

      {key && (
        <div className="absolute right-0 bottom-[30%] z-10 flex items-center gap-3">
          <button
            onClick={toggleMute}
            aria-label={muted ? "Unmute" : "Mute"}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/70 text-white hover:bg-white/10"
          >
            {muted ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M23 9l-6 6M17 9l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
          <span className="border-l-4 border-white/70 bg-neutral-700/60 py-1.5 pl-3 pr-12 text-sm">
            U/A 13+
          </span>
        </div>
      )}
    </div>
  );
};
export default VideoBackground;
