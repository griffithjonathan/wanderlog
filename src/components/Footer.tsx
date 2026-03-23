import { Compass } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-stone-200 py-8 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <div className="flex items-center justify-center gap-2 text-teal-700 font-serif text-lg font-bold mb-2">
          <Compass className="w-5 h-5" />
          Wanderlog
        </div>
        <p className="text-sm text-stone-400">A personal travel journal</p>
      </div>
    </footer>
  )
}
