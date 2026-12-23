import React, { useRef, useState } from "react";
import openAi from "../util/openai";

const GptSearchBar = () => {
  const searchText = useRef(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const createGptSearch = async () => {
    setError(null);
    const query = searchText.current.value.trim();
    if (!query) return;
    if (!openAi) {
      setError("GPT search is not set up yet.");
      return;
    }
    setLoading(true);
    try {
      const gptResults = await openAi.chat.completions.create({
        messages: [{ role: "user", content: query }],
        model: "gpt-3.5-turbo",
      });
      console.log(gptResults.choices);
    } catch (e) {
      setError("GPT search failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center px-4 pt-[30vh] text-center">
      <h1 className="text-3xl md:text-5xl font-extrabold">
        What do you feel like watching?
      </h1>
      <p className="mt-3 text-base md:text-xl text-gray-300">
        Describe a mood, a genre or a plot. Netflix GPT will find it.
      </p>

      <form
        className="mt-8 flex w-full max-w-2xl flex-col sm:flex-row gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          createGptSearch();
        }}
      >
        <input
          ref={searchText}
          type="search"
          className="h-14 flex-1 rounded bg-black/60 border border-neutral-500 px-5 text-lg text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-white"
          placeholder="e.g. funny Korean movies for a rainy night"
        />
        <button
          type="submit"
          disabled={loading}
          className="h-14 rounded bg-netflix-red px-8 text-lg font-semibold transition-colors hover:bg-netflix-redHover disabled:opacity-60"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded bg-[#e87c03] px-4 py-2 text-sm">{error}</p>
      )}
    </div>
  );
};

export default GptSearchBar;
