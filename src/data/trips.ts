import { Trip } from '../types'

export const trips: Trip[] = [
  {
    id: 'tokyo-spring-2025',
    title: 'Cherry Blossoms in Tokyo',
    location: {
      city: 'Tokyo',
      country: 'Japan',
      lat: 35.6762,
      lng: 139.6503,
    },
    date: {
      start: '2025-03-25',
      end: '2025-04-03',
    },
    coverPhoto:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
    photos: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80',
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
      'https://images.unsplash.com/photo-1551641506-ee5bf4cb45f1?w=800&q=80',
    ],
    description: `Arriving in Tokyo during cherry blossom season felt like stepping into a painting. The city transforms completely — every park, every river bank, every shrine becomes draped in clouds of soft pink and white petals.

We started each morning early, beating the crowds to the most popular hanami spots. Ueno Park was our favorite — we'd grab coffee and onigiri from the 7-Eleven and find a quiet spot beneath the oldest sakura trees to watch the petals drift down like snow.

The contrast of ancient and modern in Tokyo never gets old. One moment you're standing in the serene grounds of Senso-ji Temple with incense swirling around you, and the next you're surrounded by the neon chaos of Akihabara.

> The best ramen I've ever had was at a tiny six-seat shop in a Shinjuku alley — the kind of place you'd walk right past if you didn't know it was there.

The food alone was worth the trip. From the perfect simplicity of a bowl of tsukemen in a tiny restaurant to the theatrical precision of an omakase dinner in Ginza, every meal told a story.`,
    tags: ['asia', 'culture', 'spring', 'city'],
    highlights: [
      'Watching sunrise at Senso-ji Temple',
      'Picnicking under sakura in Ueno Park',
      'Exploring the side streets of Shimokitazawa',
      'Late-night ramen in Golden Gai',
    ],
  },
  {
    id: 'santorini-summer-2025',
    title: 'Island Days in Santorini',
    location: {
      city: 'Santorini',
      country: 'Greece',
      lat: 36.3932,
      lng: 25.4615,
    },
    date: {
      start: '2025-06-10',
      end: '2025-06-18',
    },
    coverPhoto:
      'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80',
    photos: [
      'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80',
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80',
      'https://images.unsplash.com/photo-1504512485720-7d83a16ee930?w=800&q=80',
    ],
    description: `There's a reason Santorini appears on every travel bucket list. The moment your ferry rounds the caldera and you see those iconic white buildings cascading down the cliffs, topped with blue domes against the endless Aegean Sea, you understand.

We based ourselves in Oia, in a tiny cave hotel carved right into the cliff face. Waking up to that view every morning — the deep blue water hundreds of feet below, fishing boats looking like toys — never got old.

Days were blissfully simple. Morning swim at Amoudi Bay, long lunches of fresh-caught fish and cold white wine, afternoon wandering through narrow marble streets, and evenings watching the sunset that draws crowds from across the island.

The volcanic beaches were unlike anything I'd seen before — Red Beach with its dramatic crimson cliffs, and Perissa with its jet-black sand that gets impossibly hot under the Greek sun.

## The food

Greek food hits differently when you're eating it in Greece. Simple ingredients, prepared perfectly. Tomatoes that actually taste like tomatoes. Olive oil you could drink straight. Feta that crumbles just right.`,
    tags: ['europe', 'island', 'summer', 'beach'],
    highlights: [
      'Sunset from the Oia castle ruins',
      'Swimming in Amoudi Bay',
      'Wine tasting at a volcanic vineyard',
      'Hiking from Fira to Oia along the caldera rim',
    ],
  },
  {
    id: 'banff-fall-2025',
    title: 'Wilderness & Wonder in Banff',
    location: {
      city: 'Banff',
      country: 'Canada',
      lat: 51.1784,
      lng: -115.5708,
    },
    date: {
      start: '2025-09-12',
      end: '2025-09-20',
    },
    coverPhoto:
      'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=800&q=80',
    photos: [
      'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=800&q=80',
      'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    ],
    description: `The Canadian Rockies have a way of making you feel impossibly small. Driving into Banff National Park, the mountains just keep getting bigger and more dramatic until you're surrounded on all sides by towering peaks.

Lake Louise lived up to every photo I'd ever seen — somehow even more vivid in person. That impossible turquoise color, the glacier hovering above, the perfect reflection on a still morning. We hiked the trail up to the teahouse and were rewarded with views that genuinely took my breath away.

The wildlife encounters were a highlight. We spotted elk grazing at dawn right in the town of Banff, watched a grizzly bear from a safe distance near Moraine Lake, and counted more mountain goats than I thought existed.

> There's something about standing at the edge of a glacial lake at sunrise, when you're the only person there and the mountains are reflected perfectly in the still water. It rewires something in your brain.

Johnston Canyon was a perfect rainy-day hike — the trail winds through a narrow gorge past waterfalls that thunder down from above. By the end we were soaked and grinning.

September turned out to be the perfect time to visit. The summer crowds had thinned, the larches were beginning to turn gold, and the air had that crisp autumn bite that makes every breath feel clean.`,
    tags: ['north-america', 'mountains', 'hiking', 'wildlife'],
    highlights: [
      'Sunrise at Lake Louise',
      'Spotting a grizzly near Moraine Lake',
      'Larch Valley hike with golden trees',
      'Soaking in Banff Upper Hot Springs after a long hike',
    ],
  },
]
