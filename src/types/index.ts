export interface Trip {
  id: string
  title: string
  location: {
    city: string
    country: string
    lat: number
    lng: number
  }
  date: {
    start: string
    end: string
  }
  coverPhoto: string
  photos: string[]
  description: string
  tags: string[]
  highlights: string[]
}
