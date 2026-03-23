import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { trips } from '../data/trips'
import TripCard from '../components/TripCard'

export default function Trips() {
  const [search, setSearch] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const allTags = useMemo(() => {
    const tags = new Set<string>()
    trips.forEach((t) => t.tags.forEach((tag) => tags.add(tag)))
    return Array.from(tags).sort()
  }, [])

  const filtered = useMemo(() => {
    return trips
      .filter((trip) => {
        const q = search.toLowerCase()
        const matchesSearch =
          !search ||
          trip.title.toLowerCase().includes(q) ||
          trip.location.city.toLowerCase().includes(q) ||
          trip.location.country.toLowerCase().includes(q)
        const matchesTag = !activeTag || trip.tags.includes(activeTag)
        return matchesSearch && matchesTag
      })
      .sort(
        (a, b) =>
          new Date(b.date.start).getTime() - new Date(a.date.start).getTime()
      )
  }, [search, activeTag])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-2">
        All Trips
      </h1>
      <p className="text-stone-500 mb-8">Every adventure, big and small.</p>

      <div className="relative mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
        <input
          type="text"
          placeholder="Search by title, city, or country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-stone-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveTag(null)}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
            !activeTag
              ? 'bg-teal-700 text-white'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
          }`}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeTag === tag
                ? 'bg-teal-700 text-white'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-stone-400">
          <p className="text-lg">No trips found</p>
          <p className="text-sm mt-1">Try a different search or filter</p>
        </div>
      )}
    </div>
  )
}
