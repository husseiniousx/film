import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { searchPeople } from "../services/tmdb";

export default function People() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ results: [], total_pages: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { setPage(1); }, [q]);

  useEffect(() => {
    if (!q.trim()) return;
    let active = true;
    setLoading(true); setError("");
    searchPeople(q, page)
      .then((d) => { if (active) setData(d); })
      .catch((e) => { if (active) setError(e.message || "Failed to load"); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [q, page]);

  const onSubmit = (e) => {
    e.preventDefault();
    const formQ = new FormData(e.currentTarget).get("q")?.toString() ?? "";
    setParams({ q: formQ });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">People</h1>

      <form onSubmit={onSubmit} className="mb-6 max-w-md">
        <input name="q" defaultValue={q} className="input" placeholder="Search people…" />
      </form>

      {error && <p className="text-red-400 mb-4">{error}</p>}
      {!q.trim() && <p className="text-neutral-300">Type a name to search (e.g., “Tom Hanks”).</p>}

      {loading && <p className="mt-4">Loading…</p>}

      {!loading && q.trim() && (
        <>
          {data.results.length === 0 ? (
            <p className="text-neutral-300">No people found.</p>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {data.results.map((p) => (
                  <Link key={p.id} to={`/person/${p.id}`} className="card hover:opacity-90 transition">
                    <img
                      src={p.profile_path ? `https://image.tmdb.org/t/p/w500${p.profile_path}` : "https://via.placeholder.com/500x750?text=No+Image"}
                      alt={p.name}
                      className="w-full aspect-[2/3] object-cover"
                    />
                    <div className="p-3 text-sm font-medium line-clamp-2">{p.name}</div>
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-center gap-2">
                <button className="btn btn-outline" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                  Prev
                </button>
                <span className="px-3 py-2 text-sm text-neutral-300">
                  Page {page} / {Math.min(data.total_pages || 0, 500)}
                </span>
                <button
                  className="btn btn-outline"
                  disabled={page >= Math.min(data.total_pages || 0, 500)}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
