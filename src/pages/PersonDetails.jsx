// src/pages/PersonDetails.jsx
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPerson } from '../services/tmdb'
import ErrorMessage from '../components/ErrorMessage'

export default function PersonDetails() {
  const { id } = useParams()
  const [person, setPerson] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true); setError('')
    getPerson(id)
      .then((d) => { if (active) setPerson(d) })
      .catch((e) => { if (active) setError(e.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id])

  if (loading) return <p>Loading…</p>
  if (error) return <ErrorMessage>{error}</ErrorMessage>
  if (!person) return null

  const img = person.profile_path ? `https://image.tmdb.org/t/p/w500${person.profile_path}` : null
  const cast = person.combined_credits?.cast?.slice(0, 12) || []

  return (
    <div className="grid md:grid-cols-[300px,1fr] gap-6">
      <div className="card">
        {img ? <img src={img} alt={person.name} className="w-full object-cover" /> : <div className="p-6">No Image</div>}
      </div>

      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">{person.name}</h1>
        {person.biography && <p className="text-gray-200 leading-relaxed">{person.biography}</p>}

        {cast.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-3">Known for</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {cast.map((c) => (
                <Link key={c.credit_id} to={c.media_type === 'movie' ? `/movie/${c.id}` : `/tv/${c.id}`} className="card hover:opacity-90 transition">
                  <img
                    src={c.poster_path ? `https://image.tmdb.org/t/p/w500${c.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'}
                    alt={c.title || c.name}
                    className="w-full aspect-[2/3] object-cover"
                  />
                  <div className="p-3 text-sm font-medium line-clamp-2">{c.title || c.name}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
