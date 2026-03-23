import { Link } from 'react-router-dom'
import { MapPin, Globe, Camera, ArrowRight } from 'lucide-react'
import { trips } from '../data/trips'
import TripCard from '../components/TripCard'
import TripMap from '../components/TripMap'

export default function Home() {
  const uniqueCountries = new Set(trips.map((t) => t.location.country))
  const totalPhotos = trips.reduce((sum, t) => sum + t.photos.length, 0)
  const recentTrips = [...trips]
    .sort(
      (a, b) =>
        new Date(b.date.start).getTime() - new Date(a.date.start).getTime()
    )
    .slice(0, 3)

  const stats = [
    { icon: Globe, label: 'Countries', value: uniqueCountries.size },
    { icon: MapPin, label: 'Trips', value: trips.length },
    { icon: Camera, label: 'Photos', value: totalPhotos },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-teal-700 via-teal-800 to-emerald-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Wanderlog
          </h1>
          <p className="text-teal-100 text-lg sm:text-xl max-w-lg mb-10">
            A collection of places I've been, stories I've gathered, and
            memories I never want to forget.
          </p>
          <div className="flex flex-wrap gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-xs text-teal-200 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-stone-50 to-transparent" />
      </section>

      {/* Map preview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-3 sm:p-4">
          <TripMap trips={trips} height="350px" zoom={2} />
        </div>
      </section>

      {/* Recent trips */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
            Recent Trips
          </h2>
          <Link
            to="/trips"
            className="flex items-center gap-1 text-teal-700 hover:text-teal-800 text-sm font-medium"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentTrips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      </section>
    </div>
  )
}
