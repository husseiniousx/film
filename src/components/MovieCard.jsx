import React from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie, type = "movie" }) {
  if (!movie) return null;
  const title = movie.title || movie.name;
  const href = type === "tv" ? `/tv/${movie.id}` : `/movie/${movie.id}`;
  const img = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <Link to={href} className="card card-hover overflow-hidden group">
      <div className="relative">
        <img src={img} alt={title} className="w-full aspect-[2/3] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
      </div>
      <div className="p-3">
        <div className="line-clamp-2 font-semibold">{title}</div>
        <div className="mt-1 text-sm muted">
          ⭐ {movie.vote_average?.toFixed?.(1) ?? "—"}
        </div>
      </div>
    </Link>
  );
}
