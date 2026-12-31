export type MoodTag =
  | 'love'
  | 'friendship'
  | 'happiness'
  | 'peace'
  | 'gratitude'
  | 'comfort'

export type FlowerCategory = 'bloom' | 'foliage'

export interface FlowerColorVariant {
  id: string
  label: string
  swatch: string
  /** Relative path to transparent PNG */
  src: string
}

export interface FlowerDefinition {
  id: string
  plateNumber: string
  name: string
  botanicalName: string
  category: FlowerCategory
  tagline: string
  meaningShort: string
  meaningFull: string
  emotionStory: string
  moods: MoodTag[]
  defaultColorId: string
  colors: FlowerColorVariant[]
  /** Typical studio base width in pixels at scale 1 */
  baseWidth: number
  /** Best paired with flower IDs */
  pairsWith: string[]
  priceNote: string
  /** Seasonal note for botanical journal charm */
  season: string
}

export interface PlacedStem {
  instanceId: string
  flowerId: string
  colorId: string
  /** Percentage of studio canvas width (0-100) */
  x: number
  /** Percentage of studio canvas height (0-100) */
  y: number
  /** Relative scale multiplier */
  scale: number
  /** Degrees */
  rotation: number
  flipX: boolean
  zIndex: number
}

export type WrapStyleId = 'kraft' | 'gingham' | 'linen' | 'envelope' | 'none'
export type RibbonStyleId = 'pink-bow' | 'blue-bow' | 'sage-twine' | 'none'

export type CardDesignId =
  | 'cream-linen'
  | 'herbarium'
  | 'sage-gingham'
  | 'powder-postcard'
  | 'dusty-scrapbook'

export type CardFontId = 'caveat' | 'patrick' | 'cormorant'

export type WaxSealColorId = 'dusty-pink' | 'sage' | 'powder-blue' | 'terracotta' | 'gold'

export interface GiftMessage {
  recipientName: string
  senderName: string
  isAnonymous: boolean
  occasion: string
  body: string
  cardDesign: CardDesignId
  font: CardFontId
  waxSeal: WaxSealColorId
  createdAt: string
}

export interface BouquetDraft {
  stems: PlacedStem[]
  wrapStyle: WrapStyleId
  ribbonStyle: RibbonStyleId
  basketIds: string[]
  message: GiftMessage
}

export type AppPage =
  | 'home'
  | 'library'
  | 'studio'
  | 'message'
  | 'preview'
  | 'share'
  | 'gift'
