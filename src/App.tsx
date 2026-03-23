import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Trips from './pages/Trips'
import TripDetail from './pages/TripDetail'
import MapView from './pages/MapView'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/trip/:id" element={<TripDetail />} />
          <Route path="/map" element={<MapView />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
