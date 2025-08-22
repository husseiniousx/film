import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovies } from "../services/tmdb";
import MovieCard from "../components/MovieCard";

export default function Search() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { setItems([]); setPage(1); }, [q]);

  useEffect(() => {
    if (!q.trim()) return;
    let ok = true; setLoading(true);
    searchMovies(q, page)
      .then((d) => ok && setItems((prev) => [...prev, ...(d?.results ?? [])]))
      .finally(() => ok && setLoading(false));
    return () => { ok = false; };
  }, [q, page]);

  return (
    <div className="space-y-6">
      <h1 className="title-lg">Results for “{q || '—'}”</h1>
      {!q.trim() ? (
        <p className="muted">Type in the search bar above to find movies.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {items.map((m) => <MovieCard key={m.id} movie={m} />)}
          </div>
          <div className="flex justify-center">
            <button className="btn" disabled={loading} onClick={() => setPage((p) => p + 1)}>
              {loading ? "Loading…" : "Load more"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
