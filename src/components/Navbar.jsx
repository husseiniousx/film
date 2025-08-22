import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useSearchParams } from "react-router-dom";

const navClass = ({ isActive }) =>
  `px-3 py-2 rounded-lg ${isActive ? "bg-white/10 text-white" : "text-white/70 hover:text-white hover:bg-white/5"}`;

export default function Navbar() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [q, setQ] = useState("");

  useEffect(() => setQ(params.get("q") || ""), [params]);

  const onSubmit = (e) => {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur supports-[backdrop-filter]:bg-black/30">
      <div className="container-app py-4 flex flex-wrap items-center gap-3">
        <NavLink to="/" className="text-xl font-bold tracking-tight">FilmHub</NavLink>

        <nav className="flex items-center gap-1">
          <NavLink to="/" className={navClass}>Movies</NavLink>
          <NavLink to="/tv" className={navClass}>TV</NavLink>
          <NavLink to="/favorites" className={navClass}>Favorites</NavLink>
        </nav>

        <form onSubmit={onSubmit} className="ml-auto w-full sm:w-auto">
          <div className="flex gap-2">
            <input
              className="input w-full sm:w-64"
              placeholder="Search movies…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button className="btn btn-primary">Search</button>
          </div>
        </form>
      </div>
    </header>
  );
}
