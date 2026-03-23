import { Link } from 'react-router-dom'
import { MapPin, Calendar } from 'lucide-react'
import { Trip } from '../types'

function formatDate(dateStr: string) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}

export default function TripCard({ trip }: { trip: Trip }) {
  return (
    <Link to={`/trip/${trip.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={trip.coverPhoto}
            alt={trip.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
        <div className="p-5">
          <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">
            {trip.title}
          </h3>
          <div className="flex items-center gap-4 text-sm text-stone-500">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {trip.location.city}, {trip.location.country}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(trip.date.start)}
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {trip.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 bg-stone-100 text-stone-600 rounded-full text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
