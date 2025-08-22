// src/pages/MovieDetails.jsx
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getMovie, posterUrl } from '../services/tmdb'

export default function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true); setError('')
    getMovie(id)
      .then((d) => { if (active) setMovie(d) })
      .catch((e) => { if (active) setError(e.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id])

  if (loading) return <p>Loading…</p>
  if (error) return <p className="text-red-400">{error}</p>
  if (!movie) return null

  const poster = posterUrl(movie.poster_path, 'w500')
  const year = movie.release_date?.slice(0, 4)
  const trailer = movie.videos?.results?.find((v) => v.site === 'YouTube' && v.type === 'Trailer')

  return (
    <div className="grid md:grid-cols-[300px,1fr] gap-6">
      <div className="card">
        {poster ? (
          <img src={poster} alt={movie.title} className="w-full object-cover" />
        ) : (
          <div className="p-6">No poster</div>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <div className="mt-1 text-gray-400">{year} • ⭐ {movie.vote_average?.toFixed?.(1) ?? '—'}</div>
        </div>

        <p className="text-gray-200 leading-relaxed">{movie.overview || 'No overview available.'}</p>

        {movie.genres?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {movie.genres.map((g) => (
              <span key={g.id} className="badge">{g.name}</span>
            ))}
          </div>
        )}

        {trailer && (
          <div className="aspect-video card">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title="Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}

        {movie.recommendations?.results?.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-3">You might also like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {movie.recommendations.results.slice(0, 10).map((rec) => (
                <Link key={rec.id} to={`/movie/${rec.id}`} className="card hover:opacity-90 transition">
                  <img
                    src={rec.poster_path ? `https://image.tmdb.org/t/p/w500${rec.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'}
                    alt={rec.title}
                    className="w-full aspect-[2/3] object-cover"
                  />
                  <div className="p-3 text-sm font-medium line-clamp-2">{rec.title}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
