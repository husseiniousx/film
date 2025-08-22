import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { getTrending } from "../services/tmdb";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [totalPages, setTotalPages] = useState(1);

  const hasMore = page < Math.min(totalPages || 1, 500);

  const load = useCallback(async (p, isMore = false) => {
    try {
      isMore ? setLoadingMore(true) : setLoading(true);
      setError("");
      const d = await getTrending(p);
      const results = Array.isArray(d?.results) ? d.results : [];
      setTotalPages(d?.total_pages || 1);
      setItems((prev) => (p === 1 ? results : [...prev, ...results]));
    } catch (e) {
      setError(e?.message || "Failed to load trending movies.");
    } finally {
      isMore ? setLoadingMore(false) : setLoading(false);
    }
  }, []);

  useEffect(() => { load(1); }, [load]);

  const onLoadMore = () => {
    if (!loadingMore && hasMore) {
      const next = page + 1;
      setPage(next);
      load(next, true);
    }
  };

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-600/20 via-fuchsia-600/10 to-amber-500/10">
        <div className="relative px-6 py-12 md:px-10 md:py-16 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <h1 className="title-xl">Discover movies worth your time.</h1>
            <p className="muted">Search, browse trending titles, and save your favorites. Clean UI, fast navigation.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/search" className="btn btn-primary">Start exploring</Link>
              <Link to="/favorites" className="btn">View favorites</Link>
            </div>
          </div>
          <div className="card h-56 md:h-64 lg:h-72 flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl">🍿</div>
              <p className="mt-2 text-sm muted">Grab a snack and press play.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <h2 className="title-lg">Trending this week</h2>
        </div>

        {error && (
          <div className="card p-4 border-red-500/30 bg-red-500/10">
            <p className="text-red-300">{error}</p>
            <button onClick={() => load(page)} className="btn mt-3">Try again</button>
          </div>
        )}

        {!error && (
          <>
            {loading && items.length === 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="card animate-pulse">
                    <div className="w-full aspect-[2/3] bg-white/10" />
                    <div className="p-3">
                      <div className="h-4 w-3/4 bg-white/10 rounded" />
                      <div className="h-3 w-1/3 bg-white/10 rounded mt-2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {items.map((m) => <MovieCard key={m.id} movie={m} />)}
                  {loadingMore &&
                    Array.from({ length: 5 }).map((_, i) => (
                      <div key={`more-${i}`} className="card animate-pulse">
                        <div className="w-full aspect-[2/3] bg-white/10" />
                        <div className="p-3">
                          <div className="h-4 w-3/4 bg-white/10 rounded" />
                          <div className="h-3 w-1/3 bg-white/10 rounded mt-2" />
                        </div>
                      </div>
                    ))}
                </div>
                <div className="flex justify-center">
                  <button className="btn" onClick={onLoadMore} disabled={!hasMore || loadingMore}>
                    {loadingMore ? "Loading…" : hasMore ? "Load more" : "End of list"}
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </section>
    </div>
  );
}
