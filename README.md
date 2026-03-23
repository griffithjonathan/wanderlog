# Wanderlog

A personal travel journal with an interactive map, photo galleries, and trip write-ups. Built with React + TypeScript, styled with Tailwind CSS, and deployed free on GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Adding a New Trip

Edit `src/data/trips.ts` and add a new entry to the `trips` array:

```typescript
{
  id: 'your-trip-id',            // URL-friendly unique ID
  title: 'My Trip Title',
  location: {
    city: 'City Name',
    country: 'Country',
    lat: 0.0,                    // latitude (Google Maps -> right-click -> coordinates)
    lng: 0.0,                    // longitude
  },
  date: {
    start: '2025-01-01',
    end: '2025-01-07',
  },
  coverPhoto: './photos/my-trip/cover.jpg',   // or a URL
  photos: [
    './photos/my-trip/photo1.jpg',
    './photos/my-trip/photo2.jpg',
  ],
  description: `Write your trip story here using **markdown** formatting.

You can use headings, lists, blockquotes, bold, italic, links, and more.

> Blockquotes are great for memorable moments.`,
  tags: ['europe', 'summer', 'beach'],
  highlights: [
    'A memorable moment',
    'Something you loved',
  ],
}
```

## Adding Photos

**Local photos:** Place images in the `public/photos/` folder, organized by trip:

```
public/
  photos/
    tokyo-2025/
      cover.jpg
      temple.jpg
      ramen.jpg
```

Reference them in your trip data as `./photos/tokyo-2025/cover.jpg`.

**Online photos:** You can also use any image URL directly (Unsplash, Google Photos shared links, etc.).

## Deploying to GitHub Pages

1. Create a new GitHub repository
2. Push this project to the `main` branch
3. Go to repo **Settings > Pages** and set source to **GitHub Actions**
4. Every push to `main` auto-deploys via the included GitHub Actions workflow

## Editing from Your Phone

The easiest way to add trips on the go:

1. Install the **GitHub mobile app**
2. Navigate to your repo and open `src/data/trips.ts`
3. Tap the edit (pencil) icon
4. Add your new trip entry and commit
5. The site auto-deploys in about a minute

For photos, you can upload images to `public/photos/` through the GitHub web interface on your phone or use URLs from any image hosting service.

## Project Structure

```
src/
  components/   UI building blocks (Navbar, Map, Cards, Gallery)
  data/         Trip data — this is where you add content
  pages/        Full page views (Home, Trips, Map, Trip Detail)
  types/        TypeScript interfaces
```

## Tech Stack

- **React 18** + TypeScript
- **Tailwind CSS** for styling
- **Leaflet** + React-Leaflet for maps
- **React Router** for navigation
- **React Markdown** for trip descriptions
- **GitHub Pages** for free hosting
