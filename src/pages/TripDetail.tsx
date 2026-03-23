import { useParams, Link } from 'react-router-dom'
import { MapPin, Calendar, ArrowLeft, Tag, Star } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { trips } from '../data/trips'
import PhotoGallery from '../components/PhotoGallery'
import TripMap from '../components/TripMap'

function formatDateRange(start: string, end: string) {
  const opts: Intl.DateTimeFormatOptions = {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }
  const s = new Date(start + 'T00:00:00')
  const e = new Date(end + 'T00:00:00')
  return `${s.toLocaleDateString('en-US', opts)} \u2014 ${e.toLocaleDateString('en-US', opts)}`
}

export default function TripDetail() {
  const { id } = useParams<{ id: string }>()
  const trip = trips.find((t) => t.id === id)

  if (!trip) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-stone-900 mb-4">
          Trip not found
        </h1>
        <Link to="/trips" className="text-teal-700 hover:underline">
          Back to all trips
        </Link>
      </div>
    )
  }

  return (
    <div>
      {/* Cover image */}
      <div className="relative h-[50vh] sm:h-[60vh]">
        <img
          src={trip.coverPhoto}
          alt={trip.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/trips"
              className="inline-flex items-center gap-1 text-white/80 hover:text-white text-sm mb-4"
            >
              <ArrowLeft className="w-4 h-4" /> All trips
            </Link>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
              {trip.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                {trip.location.city}, {trip.location.country}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {formatDateRange(trip.date.start, trip.date.end)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {trip.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-xs"
            >
              <Tag className="w-3 h-3" /> {tag}
            </span>
          ))}
        </div>

        {/* Highlights */}
        {trip.highlights.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 sm:p-6 mb-10">
            <h3 className="font-serif text-lg font-bold text-stone-900 mb-3 flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500" /> Highlights
            </h3>
            <ul className="space-y-2">
              {trip.highlights.map((h, i) => (
                <li
                  key={i}
                  className="text-stone-700 text-sm flex items-start gap-2"
                >
                  <span className="text-amber-500 mt-0.5 shrink-0">
                    &#x2022;
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Description */}
        <article className="prose max-w-none mb-12">
          <ReactMarkdown>{trip.description}</ReactMarkdown>
        </article>

        {/* Photo gallery */}
        {trip.photos.length > 0 && (
          <div className="mb-12">
            <h2 className="font-serif text-2xl font-bold text-stone-900 mb-6">
              Photos
            </h2>
            <PhotoGallery photos={trip.photos} title={trip.title} />
          </div>
        )}

        {/* Location map */}
        <div className="mb-8">
          <h2 className="font-serif text-2xl font-bold text-stone-900 mb-6">
            Location
          </h2>
          <TripMap
            trips={[trip]}
            height="300px"
            zoom={10}
            center={[trip.location.lat, trip.location.lng]}
          />
        </div>
      </div>
    </div>
  )
}
