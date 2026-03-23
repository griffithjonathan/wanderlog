import { trips } from '../data/trips'
import TripMap from '../components/TripMap'

export default function MapView() {
  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 64px)' }}>
      <div className="px-4 sm:px-6 py-4 bg-white border-b border-stone-200">
        <h1 className="font-serif text-xl font-bold text-stone-900">
          My Travel Map
        </h1>
        <p className="text-sm text-stone-500">
          {trips.length} places explored
        </p>
      </div>
      <div className="flex-1">
        <TripMap trips={trips} height="100%" zoom={2} center={[30, 0]} />
      </div>
    </div>
  )
}
