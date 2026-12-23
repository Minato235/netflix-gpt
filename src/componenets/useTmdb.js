import { useEffect, useState } from "react";
import { api_options, tmdbUrl } from "../util/constants";

// Cache results so switching pages doesn't refetch.
const cache = new Map();

const useTmdb = (path) => {
  const [results, setResults] = useState(() => cache.get(path) || null);

  useEffect(() => {
    if (cache.has(path)) {
      setResults(cache.get(path));
      return;
    }
    let cancelled = false;
    fetch(tmdbUrl(path), api_options)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((json) => {
        cache.set(path, json.results || []);
        if (!cancelled) setResults(json.results || []);
      })
      .catch(() => {
        if (!cancelled) setResults([]);
      });
    return () => {
      cancelled = true;
    };
  }, [path]);

  return results;
};

export default useTmdb;
