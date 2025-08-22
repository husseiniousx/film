import { useEffect, useState } from 'react'
import { getGenres } from '../services/tmdb'


export default function GenreFilter({ value = [], onChange }) {
const [genres, setGenres] = useState([])
const [error, setError] = useState('')


useEffect(() => {
let active = true
getGenres()
.then((d) => { if (active) setGenres(d.genres || []) })
.catch((e) => { if (active) setError(e.message) })
return () => { active = false }
}, [])


const toggle = (id) => {
const set = new Set(value)
set.has(id) ? set.delete(id) : set.add(id)
onChange?.(Array.from(set))
}


if (error) return <div className="text-red-400 text-sm">{error}</div>


return (
<div className="flex flex-wrap gap-2">
{genres.map((g) => (
<button
key={g.id}
onClick={() => toggle(g.id)}
className={`badge ${value.includes(g.id) ? 'ring-2 ring-indigo-500' : ''}`}
>
{g.name}
</button>
))}
</div>
)
}