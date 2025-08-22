import React, { useCallback, useEffect, useState } from "react";
import { getTrendingTV } from "../services/tmdb";
import MovieCard from "../components/MovieCard";

export default function TV() {
  const [shows, setShows] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const hasMore = page < Math.min(totalPages || 1, 500);

  const load = useCallback(async (p) => {
    if (loading) return;
    setLoading(true);
    try {
      const d = await getTrendingTV(p);
      setShows((prev) => p === 1 ? d.results ?? [] : [...prev, ...(d.results ?? [])]);
      setTotalPages(d?.total_pages || 1);
    } finally { setLoading(false); }
  }, [loading]);

  useEffect(() => { load(1); }, [load]);
  useEffect(() => { if (page > 1) load(page); }, [page, load]);

  return (
    <div className="space-y-6">
      <h1 className="title-lg">Trending TV</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {shows.map((s) => <MovieCard key={s.id} movie={s} type="tv" />)}
      </div>
      <div className="flex justify-center">
        <button className="btn" disabled={!hasMore || loading} onClick={() => setPage((p) => p + 1)}>
          {loading ? "Loading…" : hasMore ? "Load more" : "End"}
        </button>
      </div>
    </div>
  );
}
