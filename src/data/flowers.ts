import type { FlowerDefinition, MoodTag, WrapStyleId, RibbonStyleId } from '../types'

export const MOOD_FILTERS: { id: MoodTag | 'all'; label: string; note: string; dot: string }[] = [
  { id: 'all', label: 'All Blooms', note: 'Every plate in our journal', dot: '#8fa181' },
  { id: 'love', label: 'Love & Romance', note: 'Deep affection & devotion', dot: '#d89ca2' },
  { id: 'friendship', label: 'Friendship', note: 'Warmth, joy & loyalty', dot: '#e0b868' },
  { id: 'happiness', label: 'Happiness', note: 'Sunshine & bright wishes', dot: '#d9a441' },
  { id: 'peace', label: 'Peace & Calm', note: 'Quiet serenity & comfort', dot: '#9b8eb8' },
  { id: 'gratitude', label: 'Gratitude', note: 'Grace & heartfelt thanks', dot: '#89a7b8' },
  { id: 'comfort', label: 'Gentle Healing', note: 'Patience & tender care', dot: '#99ad8c' },
]

export const FLOWERS: FlowerDefinition[] = [
  {
    id: 'rose',
    plateNumber: 'Plate I',
    name: 'Garden Rose',
    botanicalName: 'Rosa centifolia',
    category: 'bloom',
    tagline: 'Love & admiration',
    meaningShort: 'affection and tender love',
    meaningFull: 'A timeless emblem of heartfelt devotion, admiration, and quiet grace. Soft dusty roses speak of gentle gratitude and lasting affection.',
    emotionStory: 'Tuck a garden rose into the heart of a bouquet when words feel too small to hold how deeply someone is cherished.',
    moods: ['love', 'gratitude'],
    defaultColorId: 'dusty-pink',
    colors: [
      { id: 'dusty-pink', label: 'Dusty Pink', swatch: '#d99aa2', src: '/images/flowers/rose_dusty-pink.png' },
      { id: 'ivory', label: 'Cream Ivory', swatch: '#f1e8dc', src: '/images/flowers/rose_ivory.png' },
      { id: 'burgundy', label: 'Vintage Wine', swatch: '#99505e', src: '/images/flowers/rose_burgundy.png' },
      { id: 'powder-blue', label: 'Powder Blue', swatch: '#94b2c4', src: '/images/flowers/rose_powder-blue.png' },
    ],
    baseWidth: 158,
    pairsWith: ['eucalyptus', 'babysbreath', 'peony'],
    priceNote: 'Stem · $4',
    season: 'Late Spring – Autumn',
  },
  {
    id: 'sunflower',
    plateNumber: 'Plate II',
    name: 'Sunflower',
    botanicalName: 'Helianthus annuus',
    category: 'bloom',
    tagline: 'Happiness & positivity',
    meaningShort: 'sunshine and joyful warmth',
    meaningFull: 'Always turning toward the light, the sunflower symbolizes unwavering joy, optimism, and the warmth of a bright spirit.',
    emotionStory: 'Chosen for best friends, milestones, and rainy days—a quiet promise that brighter mornings are already on the way.',
    moods: ['happiness', 'friendship'],
    defaultColorId: 'golden',
    colors: [
      { id: 'golden', label: 'Golden Sun', swatch: '#d9a441', src: '/images/flowers/sunflower_golden.png' },
      { id: 'honey', label: 'Honey Amber', swatch: '#c97e3b', src: '/images/flowers/sunflower_honey.png' },
      { id: 'butter', label: 'Pale Butter', swatch: '#e6ca7d', src: '/images/flowers/sunflower_butter.png' },
    ],
    baseWidth: 168,
    pairsWith: ['daisy', 'chamomile', 'eucalyptus'],
    priceNote: 'Stem · $5',
    season: 'Summer – Early Autumn',
  },
  {
    id: 'tulip',
    plateNumber: 'Plate III',
    name: 'Tulip',
    botanicalName: 'Tulipa gesneriana',
    category: 'bloom',
    tagline: 'Affection & perfect love',
    meaningShort: 'gentle affection and devotion',
    meaningFull: 'Cupped petals symbolize sincere affection, cheerful beginnings, and the comfort of feeling completely understood.',
    emotionStory: 'Simple, poetic, and never overly loud—tulips carry warm affection without needing grand gestures.',
    moods: ['love', 'happiness'],
    defaultColorId: 'blush',
    colors: [
      { id: 'blush', label: 'Dusty Blush', swatch: '#dda0a8', src: '/images/flowers/tulip_blush.png' },
      { id: 'butter', label: 'Butter Cream', swatch: '#e8cc7e', src: '/images/flowers/tulip_butter.png' },
      { id: 'ivory', label: 'Warm Ivory', swatch: '#f3eadc', src: '/images/flowers/tulip_ivory.png' },
      { id: 'lilac', label: 'Soft Lilac', swatch: '#b99fc0', src: '/images/flowers/tulip_lilac.png' },
    ],
    baseWidth: 126,
    pairsWith: ['peony', 'babysbreath', 'lavender'],
    priceNote: 'Stem · $3',
    season: 'Early – Mid Spring',
  },
  {
    id: 'daisy',
    plateNumber: 'Plate IV',
    name: 'Garden Daisy',
    botanicalName: 'Bellis perennis',
    category: 'bloom',
    tagline: 'Innocence & friendship',
    meaningShort: 'true friendship and purity',
    meaningFull: 'Playful and steady, daisies honor loyal friendship, honest laughter, and the small everyday kindnesses we treasure.',
    emotionStory: 'A sweet nod to shared secrets, long walks, and the friend who always feels like home.',
    moods: ['friendship', 'happiness', 'comfort'],
    defaultColorId: 'cream',
    colors: [
      { id: 'cream', label: 'Classic White', swatch: '#f2ece1', src: '/images/flowers/daisy_cream.png' },
      { id: 'blush', label: 'Petal Blush', swatch: '#e4bcc0', src: '/images/flowers/daisy_blush.png' },
      { id: 'sky', label: 'Pale Sky', swatch: '#bdd0db', src: '/images/flowers/daisy_sky.png' },
    ],
    baseWidth: 132,
    pairsWith: ['sunflower', 'chamomile', 'lavender'],
    priceNote: 'Stem · $2',
    season: 'Spring – Summer',
  },
  {
    id: 'lavender',
    plateNumber: 'Plate V',
    name: 'Lavender',
    botanicalName: 'Lavandula angustifolia',
    category: 'bloom',
    tagline: 'Peace & serenity',
    meaningShort: 'calm and quiet peace',
    meaningFull: 'Beloved for centuries in apothecaries and linen drawers, lavender brings stillness, restorative calm, and gentle grace.',
    emotionStory: 'Add lavender for someone who has been carrying too much—like tucking a deep breath inside their envelope.',
    moods: ['peace', 'comfort'],
    defaultColorId: 'violet',
    colors: [
      { id: 'violet', label: 'Dusty Violet', swatch: '#9888b4', src: '/images/flowers/lavender_violet.png' },
      { id: 'blue', label: 'Powder Blue', swatch: '#8aa8bd', src: '/images/flowers/lavender_blue.png' },
      { id: 'rose', label: 'Muted Mauve', swatch: '#b58ba4', src: '/images/flowers/lavender_rose.png' },
    ],
    baseWidth: 122,
    pairsWith: ['chamomile', 'rose', 'eucalyptus'],
    priceNote: 'Sprig · $3',
    season: 'Mid Summer',
  },
  {
    id: 'peony',
    plateNumber: 'Plate VI',
    name: 'Garden Peony',
    botanicalName: 'Paeonia lactiflora',
    category: 'bloom',
    tagline: 'Romance & prosperity',
    meaningShort: 'romance and heartfelt blessings',
    meaningFull: 'Layer upon layer of ruffled silk petals signify romance, abundant good fortune, and wishing someone a life in full bloom.',
    emotionStory: 'The centerpiece of keepsake bouquets—best for anniversaries, new chapters, and tender love notes.',
    moods: ['love', 'gratitude', 'happiness'],
    defaultColorId: 'blush',
    colors: [
      { id: 'blush', label: 'Blush Pink', swatch: '#e1aeb4', src: '/images/flowers/peony_blush.png' },
      { id: 'ivory', label: 'Silk Ivory', swatch: '#f3e9de', src: '/images/flowers/peony_ivory.png' },
      { id: 'peach', label: 'Vintage Peach', swatch: '#e2a68f', src: '/images/flowers/peony_peach.png' },
    ],
    baseWidth: 174,
    pairsWith: ['rose', 'hydrangea', 'eucalyptus'],
    priceNote: 'Stem · $6',
    season: 'Late Spring',
  },
  {
    id: 'hydrangea',
    plateNumber: 'Plate VII',
    name: 'Hydrangea',
    botanicalName: 'Hydrangea macrophylla',
    category: 'bloom',
    tagline: 'Gratitude & grace',
    meaningShort: 'heartfelt gratitude and understanding',
    meaningFull: 'A generous cloud of tiny blossoms gathered together, hydrangeas symbolize sincere thanks, empathy, and quiet abundance.',
    emotionStory: 'Send a powder-blue hydrangea to say "thank you for seeing me" or to soften an honest apology.',
    moods: ['gratitude', 'peace', 'comfort'],
    defaultColorId: 'powder-blue',
    colors: [
      { id: 'powder-blue', label: 'Powder Blue', swatch: '#8eb1c6', src: '/images/flowers/hydrangea_powder-blue.png' },
      { id: 'blush', label: 'Dusty Pink', swatch: '#d6a1ac', src: '/images/flowers/hydrangea_blush.png' },
      { id: 'periwinkle', label: 'Soft Periwinkle', swatch: '#989ec4', src: '/images/flowers/hydrangea_periwinkle.png' },
      { id: 'sage', label: 'Antique Sage', swatch: '#b7c4a9', src: '/images/flowers/hydrangea_sage.png' },
    ],
    baseWidth: 178,
    pairsWith: ['peony', 'rose', 'babysbreath'],
    priceNote: 'Stem · $5',
    season: 'Summer – Autumn',
  },
  {
    id: 'chamomile',
    plateNumber: 'Plate VIII',
    name: 'Chamomile',
    botanicalName: 'Matricaria chamomilla',
    category: 'bloom',
    tagline: 'Patience & comfort',
    meaningShort: 'patience and gentle healing',
    meaningFull: 'Known as a quiet remedy in tea cups and meadow bundles, chamomile expresses steady encouragement, rest, and sweet comfort.',
    emotionStory: 'Ideal for cheering up a tired soul or pairing beside brighter blooms to give an arrangement a wildflower charm.',
    moods: ['comfort', 'peace', 'friendship'],
    defaultColorId: 'cream',
    colors: [
      { id: 'cream', label: 'Meadow Cream', swatch: '#efe7d6', src: '/images/flowers/chamomile_cream.png' },
      { id: 'lemon', label: 'Soft Lemon', swatch: '#ebe0a9', src: '/images/flowers/chamomile_lemon.png' },
    ],
    baseWidth: 145,
    pairsWith: ['lavender', 'daisy', 'sunflower'],
    priceNote: 'Sprig · $2',
    season: 'Late Spring – Summer',
  },
  {
    id: 'eucalyptus',
    plateNumber: 'Foliage A',
    name: 'Silver Eucalyptus',
    botanicalName: 'Eucalyptus cinerea',
    category: 'foliage',
    tagline: 'Protection & renewal',
    meaningShort: 'fresh renewal and calm balance',
    meaningFull: 'Rounding out the bouquet with muted sage coins, eucalyptus symbolizes healing, fresh starts, and quiet harmony.',
    emotionStory: 'Layer two or three sprigs behind focal blooms so your bouquet breathes like a freshly gathered cottage bundle.',
    moods: ['peace', 'comfort'],
    defaultColorId: 'sage',
    colors: [
      { id: 'sage', label: 'Sage Green', swatch: '#8ea386', src: '/images/flowers/eucalyptus_sage.png' },
      { id: 'silver', label: 'Silver Mint', swatch: '#a6beb5', src: '/images/flowers/eucalyptus_silver.png' },
    ],
    baseWidth: 148,
    pairsWith: ['rose', 'peony', 'hydrangea'],
    priceNote: 'Sprig · $2',
    season: 'Year-round',
  },
  {
    id: 'babysbreath',
    plateNumber: 'Foliage B',
    name: "Baby's Breath",
    botanicalName: 'Gypsophila paniculata',
    category: 'foliage',
    tagline: 'Everlasting devotion',
    meaningShort: 'delicate everlasting devotion',
    meaningFull: 'Tiny pearly blossoms drifting like morning mist, symbolizing sincere devotion, tenderness, and timeless memories.',
    emotionStory: 'Scatter a sprig between roses, tulips, or peonies to give your arrangement a storybook cloud-like softness.',
    moods: ['love', 'friendship'],
    defaultColorId: 'ivory',
    colors: [
      { id: 'ivory', label: 'Ivory Cloud', swatch: '#efe9dc', src: '/images/flowers/babysbreath_ivory.png' },
      { id: 'blush', label: 'Soft Blush', swatch: '#e7cfd1', src: '/images/flowers/babysbreath_blush.png' },
    ],
    baseWidth: 152,
    pairsWith: ['rose', 'tulip', 'peony'],
    priceNote: 'Sprig · $2',
    season: 'Year-round',
  },
]

export const FLOWER_MAP: Record<string, FlowerDefinition> = Object.fromEntries(
  FLOWERS.map((f) => [f.id, f])
)

export const WRAP_OPTIONS: { id: WrapStyleId; label: string; note: string }[] = [
  { id: 'kraft', label: 'Kraft Paper', note: 'Warm vintage florist cone' },
  { id: 'gingham', label: 'Sage Gingham', note: 'Signature woven plaid cloth' },
  { id: 'linen', label: 'Cream Linen', note: 'Soft scalloped cotton sheet' },
  { id: 'envelope', label: 'Love Letter', note: 'Tucked inside cream envelope' },
  { id: 'none', label: 'Flatlay', note: 'Loose pressed stems on paper' },
]

export const RIBBON_OPTIONS: { id: RibbonStyleId; label: string; swatch: string }[] = [
  { id: 'pink-bow', label: 'Dusty Pink Silk', swatch: '#d89ca2' },
  { id: 'blue-bow', label: 'Powder Blue Silk', swatch: '#9cb6c4' },
  { id: 'sage-twine', label: 'Sage Garden Twine', swatch: '#8fa181' },
  { id: 'none', label: 'No Ribbon', swatch: 'transparent' },
]

export function getFlowerVariantSrc(flowerId: string, colorId?: string): string {
  const flower = FLOWER_MAP[flowerId]
  if (!flower) return ''
  const match = flower.colors.find((c) => c.id === colorId) ?? flower.colors[0]
  return match.src
}

export function buildMeaningSummary(flowerIds: string[]): {
  uniqueFlowers: FlowerDefinition[]
  keywords: string[]
  poeticLine: string
} {
  const seen = new Set<string>()
  const uniqueFlowers: FlowerDefinition[] = []
  for (const id of flowerIds) {
    if (!seen.has(id) && FLOWER_MAP[id]) {
      seen.add(id)
      uniqueFlowers.push(FLOWER_MAP[id])
    }
  }

  const keywords = uniqueFlowers.map((f) => f.tagline.split('&')[0].trim())

  if (uniqueFlowers.length === 0) {
    return {
      uniqueFlowers: [],
      keywords: [],
      poeticLine: 'Choose a few stems to uncover the story your bouquet wants to tell.',
    }
  }

  const phrases = uniqueFlowers.slice(0, 4).map((f) => f.meaningShort)
  let joined = ''
  if (phrases.length === 1) {
    joined = phrases[0]
  } else if (phrases.length === 2) {
    joined = `${phrases[0]} and ${phrases[1]}`
  } else {
    joined = `${phrases.slice(0, -1).join(', ')}, and ${phrases[phrases.length - 1]}`
  }

  return {
    uniqueFlowers,
    keywords,
    poeticLine: `Together, these blooms speak of ${joined}.`,
  }
}
