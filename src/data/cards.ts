import type {
  CardDesignId,
  CardFontId,
  PlacedStem,
  RibbonStyleId,
  WaxSealColorId,
  WrapStyleId,
} from '../types'

export const CARD_DESIGNS: {
  id: CardDesignId
  label: string
  subtitle: string
  previewClass: string
}[] = [
  {
    id: 'cream-linen',
    label: 'Cream Linen',
    subtitle: 'Soft deckled stationery',
    previewClass: 'bg-cream-paper border-[#cbbba5]',
  },
  {
    id: 'herbarium',
    label: 'Botanical Journal',
    subtitle: 'Faint ruled journal sheet',
    previewClass: 'bg-parchment-journal border-[#c2b29a]',
  },
  {
    id: 'sage-gingham',
    label: 'Sage Gingham',
    subtitle: 'Woven plaid keepsake frame',
    previewClass: 'bg-sage-plaid-mini border-[#8fa181]',
  },
  {
    id: 'powder-postcard',
    label: 'Powder Postcard',
    subtitle: 'Vintage airmail border',
    previewClass: 'bg-blue-plaid-mini border-[#9cb6c4]',
  },
  {
    id: 'dusty-scrapbook',
    label: 'Dusty Pink Note',
    subtitle: 'Blush pressed scrapbook',
    previewClass: 'bg-pink-plaid-mini border-[#d89ca2]',
  },
]

export const CARD_FONTS: {
  id: CardFontId
  label: string
  familyClass: string
  sample: string
}[] = [
  { id: 'caveat', label: 'Caveat', familyClass: 'font-script', sample: 'Warm handwritten script' },
  { id: 'patrick', label: 'Patrick Hand', familyClass: 'font-hand', sample: 'Neat journal print' },
  { id: 'cormorant', label: 'Cormorant', familyClass: 'font-serif italic', sample: 'Classic letter italic' },
]

export const WAX_SEALS: {
  id: WaxSealColorId
  label: string
  bg: string
  border: string
  iconColor: string
}[] = [
  { id: 'dusty-pink', label: 'Dusty Pink', bg: '#cf8c93', border: '#a8656d', iconColor: '#fbeff0' },
  { id: 'sage', label: 'Sage Leaf', bg: '#7f9372', border: '#596b4d', iconColor: '#f1f5ec' },
  { id: 'powder-blue', label: 'Powder Blue', bg: '#84a2b3', border: '#5a7686', iconColor: '#eef5f8' },
  { id: 'terracotta', label: 'Warm Clay', bg: '#b8765b', border: '#874f39', iconColor: '#fbf1ec' },
  { id: 'gold', label: 'Antique Gold', bg: '#c6a05e', border: '#947236', iconColor: '#fff9eb' },
]

export const OCCASION_TAGS = [
  'Just Because',
  'Happy Birthday',
  'Thank You',
  'Thinking of You',
  'With Love',
  'Get Well Soon',
  'Congratulations',
  'I Miss You',
]

export const MESSAGE_PROMPTS: { label: string; occasion: string; text: string }[] = [
  {
    label: 'Sunshine friend',
    occasion: 'Happy Birthday',
    text: 'Happy birthday! Thank you for bringing so much warmth and laughter into my life. I gathered these blooms to remind you how brightly you shine.',
  },
  {
    label: 'Little reminder',
    occasion: 'Just Because',
    text: 'Just a little reminder that you make the world more beautiful. I hope these flowers make you smile today.',
  },
  {
    label: 'Deep thanks',
    occasion: 'Thank You',
    text: 'Thank you for always listening with such kindness and patience. Your friendship is one of my favorite things in the world.',
  },
  {
    label: 'Quiet comfort',
    occasion: 'Thinking of You',
    text: 'Sending a soft handful of peace and comfort your way. No rush, no pressure—just know I am quietly cheering for you.',
  },
]

export interface StarterBouquet {
  id: string
  label: string
  note: string
  wrapStyle: WrapStyleId
  ribbonStyle: RibbonStyleId
  stems: Omit<PlacedStem, 'instanceId'>[]
}

export const STARTER_BOUQUETS: StarterBouquet[] = [
  {
    id: 'sunshine-friend',
    label: 'Sunshine Friend',
    note: 'Sunflowers, pink roses & daisies',
    wrapStyle: 'kraft',
    ribbonStyle: 'pink-bow',
    stems: [
      { flowerId: 'eucalyptus', colorId: 'sage', x: 35, y: 39, scale: 1.05, rotation: -30, flipX: false, zIndex: 1 },
      { flowerId: 'eucalyptus', colorId: 'sage', x: 66, y: 40, scale: 1.0, rotation: 28, flipX: true, zIndex: 2 },
      { flowerId: 'babysbreath', colorId: 'ivory', x: 50, y: 33, scale: 0.95, rotation: 6, flipX: false, zIndex: 3 },
      { flowerId: 'sunflower', colorId: 'golden', x: 40, y: 39, scale: 1.06, rotation: -16, flipX: false, zIndex: 5 },
      { flowerId: 'sunflower', colorId: 'butter', x: 60, y: 42, scale: 0.9, rotation: 18, flipX: true, zIndex: 6 },
      { flowerId: 'rose', colorId: 'dusty-pink', x: 50, y: 47, scale: 1.0, rotation: 2, flipX: false, zIndex: 8 },
      { flowerId: 'daisy', colorId: 'cream', x: 31, y: 46, scale: 0.95, rotation: -26, flipX: false, zIndex: 9 },
      { flowerId: 'daisy', colorId: 'cream', x: 68, y: 48, scale: 0.9, rotation: 24, flipX: true, zIndex: 10 },
      { flowerId: 'chamomile', colorId: 'cream', x: 52, y: 30, scale: 0.85, rotation: -6, flipX: false, zIndex: 4 },
    ],
  },
  {
    id: 'soft-romance',
    label: 'Soft Romance',
    note: 'Peonies, blush roses & tulips',
    wrapStyle: 'linen',
    ribbonStyle: 'pink-bow',
    stems: [
      { flowerId: 'eucalyptus', colorId: 'silver', x: 34, y: 41, scale: 1.05, rotation: -32, flipX: false, zIndex: 1 },
      { flowerId: 'eucalyptus', colorId: 'silver', x: 66, y: 40, scale: 1.05, rotation: 30, flipX: true, zIndex: 2 },
      { flowerId: 'babysbreath', colorId: 'blush', x: 44, y: 32, scale: 0.95, rotation: -12, flipX: false, zIndex: 3 },
      { flowerId: 'babysbreath', colorId: 'ivory', x: 58, y: 34, scale: 0.92, rotation: 14, flipX: true, zIndex: 4 },
      { flowerId: 'peony', colorId: 'blush', x: 48, y: 42, scale: 1.1, rotation: -6, flipX: false, zIndex: 6 },
      { flowerId: 'rose', colorId: 'dusty-pink', x: 36, y: 47, scale: 0.96, rotation: -20, flipX: false, zIndex: 7 },
      { flowerId: 'rose', colorId: 'ivory', x: 62, y: 47, scale: 0.94, rotation: 18, flipX: true, zIndex: 8 },
      { flowerId: 'tulip', colorId: 'blush', x: 58, y: 34, scale: 0.95, rotation: 12, flipX: false, zIndex: 5 },
      { flowerId: 'tulip', colorId: 'ivory', x: 38, y: 35, scale: 0.9, rotation: -18, flipX: true, zIndex: 5 },
    ],
  },
  {
    id: 'quiet-peace',
    label: 'Quiet Peace',
    note: 'Hydrangea, lavender & chamomile',
    wrapStyle: 'gingham',
    ribbonStyle: 'blue-bow',
    stems: [
      { flowerId: 'eucalyptus', colorId: 'silver', x: 36, y: 40, scale: 1.04, rotation: -28, flipX: false, zIndex: 1 },
      { flowerId: 'eucalyptus', colorId: 'sage', x: 64, y: 42, scale: 1.0, rotation: 28, flipX: true, zIndex: 2 },
      { flowerId: 'lavender', colorId: 'violet', x: 33, y: 36, scale: 1.06, rotation: -22, flipX: false, zIndex: 3 },
      { flowerId: 'lavender', colorId: 'blue', x: 66, y: 35, scale: 1.04, rotation: 22, flipX: true, zIndex: 4 },
      { flowerId: 'hydrangea', colorId: 'powder-blue', x: 50, y: 42, scale: 1.15, rotation: -2, flipX: false, zIndex: 5 },
      { flowerId: 'chamomile', colorId: 'cream', x: 40, y: 46, scale: 0.95, rotation: -14, flipX: false, zIndex: 7 },
      { flowerId: 'chamomile', colorId: 'cream', x: 62, y: 48, scale: 0.92, rotation: 16, flipX: true, zIndex: 8 },
      { flowerId: 'daisy', colorId: 'sky', x: 49, y: 32, scale: 0.88, rotation: 4, flipX: false, zIndex: 6 },
    ],
  },
]

export const SAMPLE_GIFT_PAYLOAD = {
  stems: STARTER_BOUQUETS[0].stems.map((s, idx) => ({ ...s, instanceId: `sample-${idx}` })),
  wrapStyle: 'kraft' as WrapStyleId,
  ribbonStyle: 'pink-bow' as RibbonStyleId,
  message: {
    recipientName: 'Friend',
    senderName: 'Nour',
    isAnonymous: false,
    occasion: 'Happy Birthday',
    body: 'Happy birthday! Thank you for bringing so much sunshine into my life. I picked sunflowers for joy, dusty roses for affection, and daisies for our friendship.',
    cardDesign: 'cream-linen' as CardDesignId,
    font: 'caveat' as CardFontId,
    waxSeal: 'dusty-pink' as WaxSealColorId,
    createdAt: '2026-12-31',
  },
}
