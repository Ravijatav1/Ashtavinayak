export interface GalleryItem {
  id: number;
  title: string;
  category: 'Wedding' | 'Birthday Party' | 'Kitty Party' | 'Engagement' | 'Anniversary' | 'Other';
  type: 'image' | 'video';
  url: string;
  thumbnailUrl?: string;
  description: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Celestial Open-Air Nuptials",
    category: "Wedding",
    type: "image",
    url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200",
    description: "A breathtaking outdoor garden ceremony featuring custom pristine drapery and lush white orchids under a golden sunset sky."
  },
  {
    id: 2,
    title: "Exchange of Eternal Vows",
    category: "Wedding",
    type: "video",
    url: "https://assets.mixkit.co/videos/preview/mixkit-wedding-rings-and-flowers-close-up-vibe-34254-large.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
    description: "A close-up cinematic cinematic gaze highlighting the rings and delicate floral setup during the exchange vows."
  },
  {
    id: 3,
    title: "Classic Royalty Reception",
    category: "Wedding",
    type: "image",
    url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200",
    description: "Elegant ballroom design centering massive crystal chandeliers, exquisite silver dinnerware and delicate white centerpieces."
  },
  {
    id: 4,
    title: "Majestic Dream Entrance",
    category: "Wedding",
    type: "image",
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200",
    description: "The grand corridor lined with glowing candles and fairy light drops, welcoming the bride and groom."
  },
  {
    id: 5,
    title: "Pastel Balloon Circus Birthday",
    category: "Birthday Party",
    type: "image",
    url: "https://images.unsplash.com/photo-1464349153735-7db51924f6df?auto=format&fit=crop&q=80&w=1200",
    description: "A magical wonderland theme featuring structural pastel balloon sculpting, candy clouds, and customized cartoon props."
  },
  {
    id: 6,
    title: "A Wish Under Burning Candles",
    category: "Birthday Party",
    type: "video",
    url: "https://assets.mixkit.co/videos/preview/mixkit-birthday-cake-with-burning-candles-in-dim-lighting-34138-large.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=800",
    description: "A beautifully decorated velvet layer cake with shining candles reflecting in the eyes of loved ones."
  },
  {
    id: 7,
    title: "Vibrant Retro Birthday Bash",
    category: "Birthday Party",
    type: "image",
    url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=1200",
    description: "Spirited neon signage, mirror disco balls, custom sweet stations and interactive mocktail bars designed for active youth."
  },
  {
    id: 8,
    title: "Chic Afternoon Tea Society",
    category: "Kitty Party",
    type: "image",
    url: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=1200",
    description: "A premium floral-themed brunch with high tea trays, customized delicate pastel linen, and acoustic live violin pairings."
  },
  {
    id: 9,
    title: "Laughter over Gourmet Entrées",
    category: "Kitty Party",
    type: "video",
    url: "https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-at-a-dinner-party-40407-large.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800",
    description: "An elegant evening of friends clinking glasses and celebrating intimate milestones over custom courses."
  },
  {
    id: 10,
    title: "French Botanical Grazing Party",
    category: "Kitty Party",
    type: "image",
    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200",
    description: "Artistic charcuterie spreads, fine imported cheese, edible flowers, and white-glove champagne service."
  },
  {
    id: 11,
    title: "Eternal Diamond Promises",
    category: "Engagement",
    type: "image",
    url: "https://images.unsplash.com/photo-1482235225574-c3769283d9c8?auto=format&fit=crop&q=80&w=1200",
    description: "The heartwarming close-up capture of the exact proposal minute, framed by ocean waves and soft violin play."
  },
  {
    id: 12,
    title: "Fitting the Bridal Ring",
    category: "Engagement",
    type: "video",
    url: "https://assets.mixkit.co/videos/preview/mixkit-groom-putting-ring-on-brides-finger-41133-large.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800",
    description: "A slow-motion romantic film sequence of the ring gliding onto the finger amidst blooming blossoms."
  },
  {
    id: 13,
    title: "Enchanted Botanical Meadow",
    category: "Engagement",
    type: "image",
    url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200",
    description: "A mesmerizing ring ceremony styled inside a custom-built clear glass conservatory glowing with warm string lamps."
  },
  {
    id: 14,
    title: "Silver Laurel Jubilee",
    category: "Anniversary",
    type: "image",
    url: "https://images.unsplash.com/photo-1507504038482-76210f6ec3b7?auto=format&fit=crop&q=80&w=1200",
    description: "A grand celebration of 25 years of love, highlighted by silver drapery, metallic floristry, and custom video recap diaries."
  },
  {
    id: 15,
    title: "Toasting to Eternal Years",
    category: "Anniversary",
    type: "video",
    url: "https://assets.mixkit.co/videos/preview/mixkit-couple-clinking-glasses-of-champagne-at-a-party-40338-large.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=800",
    description: "Sipping hand-selected vintages and raising glass flutes together to celebrate decades of companionship."
  },
  {
    id: 16,
    title: "Golden Hour Sunset Toast",
    category: "Anniversary",
    type: "image",
    url: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=1200",
    description: "Intimate roof terrace dinner setup reflecting the warm hues of gold, overlooking historic skyline limits."
  },
  {
    id: 17,
    title: "Imperial Grand Gala Reception",
    category: "Other",
    type: "image",
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200",
    description: "A massive, beautifully organized heritage hall reception, customized with hand-woven silk fabrics and ambient lights."
  },
  {
    id: 18,
    title: "Dreamcatcher Garden Pavilion",
    category: "Other",
    type: "image",
    url: "https://images.unsplash.com/photo-1505232458627-5ec90be5864e?auto=format&fit=crop&q=80&w=1200",
    description: "A whimsical bohemian festival theme created inside a luxury lawn marquee using linen spreads, dry pampas grass, and carpets."
  }
];
