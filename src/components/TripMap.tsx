import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Icon } from 'leaflet'
import { Link } from 'react-router-dom'
import { Trip } from '../types'

const pinIcon = new Icon({
  iconUrl: `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36"><path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24s12-15 12-24C24 5.4 18.6 0 12 0z" fill="#0F766E"/><circle cx="12" cy="11" r="4" fill="white"/></svg>'
  )}`,
  iconSize: [24, 36],
  iconAnchor: [12, 36],
  popupAnchor: [0, -36],
})

interface TripMapProps {
  trips: Trip[]
  height?: string
  zoom?: number
  center?: [number, number]
}

export default function TripMap({
  trips,
  height = '400px',
  zoom = 2,
  center = [30, 0],
}: TripMapProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ height, width: '100%' }}
      scrollWheelZoom={true}
      className="rounded-2xl"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      {trips.map((trip) => (
        <Marker
          key={trip.id}
          position={[trip.location.lat, trip.location.lng]}
          icon={pinIcon}
        >
          <Popup>
            <Link to={`/trip/${trip.id}`} className="block no-underline">
              <img
                src={trip.coverPhoto}
                alt={trip.title}
                className="w-44 h-28 object-cover rounded-lg mb-2"
              />
              <p className="font-bold text-sm text-stone-800 !m-0">
                {trip.title}
              </p>
              <p className="text-xs text-stone-500 !m-0">
                {trip.location.city}, {trip.location.country}
              </p>
            </Link>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
