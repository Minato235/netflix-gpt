import React, { useRef, useState } from "react";
import openAi from "../util/openai";

const GptSearchBar = () => {
  const searchText = useRef(null);
  const [error, setError] = useState(null);

  const createGptSearch = async () => {
    setError(null);
    const query = searchText.current.value.trim();
    if (!query) return;
    if (!openAi) {
      setError("GPT search is not set up yet.");
      return;
    }
    try {
      const gptResults = await openAi.chat.completions.create({
        messages: [{ role: "user", content: query }],
        model: "gpt-3.5-turbo",
      });
      console.log(gptResults.choices);
    } catch (e) {
      setError("GPT search failed. Try again.");
    }
  };

  return (
    <div className="flex justify-center py-60">
      <form className="w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
        <div className="relative px-2">
          <input
            ref={searchText}
            type="search"
            className="w-full p-3 pl-10 text-2xl text-red-500 border rounded-lg bg-red-50 focus:ring-red-500 focus:border-red-500"
            placeholder="Search for movies or shows..."
          />
          <button
            onClick={createGptSearch}
            className="absolute  right-2 bottom-2 bg-red-500 text-white p-2 rounded-lg hover:bg-red-600"
          >
            Search
          </button>
        </div>
        {error && <p className="text-red-500 font-bold px-2 pt-2">{error}</p>}
      </form>
    </div>
  );
};

export default GptSearchBar;
