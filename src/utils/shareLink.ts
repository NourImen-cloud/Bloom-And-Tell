import LZString from 'lz-string'
import type {
  CardDesignId,
  CardFontId,
  GiftMessage,
  PlacedStem,
  RibbonStyleId,
  WaxSealColorId,
  WrapStyleId,
} from '../types'

export interface SharedGiftData {
  stems: PlacedStem[]
  wrapStyle: WrapStyleId
  ribbonStyle: RibbonStyleId
  message: GiftMessage
}

/** Compact tuple format to keep share URLs short for WhatsApp & DMs */
interface CompactGift {
  v: 1
  w: WrapStyleId
  r: RibbonStyleId
  /** [flowerId, colorId, x, y, scale, rotation, flipX(0/1), zIndex] */
  s: [string, string, number, number, number, number, number, number][]
  m: {
    to: string
    fr: string
    an: number
    oc: string
    bd: string
    cd: CardDesignId
    ft: CardFontId
    wx: WaxSealColorId
    dt: string
  }
}

export function encodeGiftToHash(data: SharedGiftData): string {
  const compact: CompactGift = {
    v: 1,
    w: data.wrapStyle,
    r: data.ribbonStyle,
    s: data.stems.map((stem) => [
      stem.flowerId,
      stem.colorId,
      Math.round(stem.x * 10) / 10,
      Math.round(stem.y * 10) / 10,
      Math.round(stem.scale * 100) / 100,
      Math.round(stem.rotation),
      stem.flipX ? 1 : 0,
      stem.zIndex,
    ]),
    m: {
      to: data.message.recipientName,
      fr: data.message.senderName,
      an: data.message.isAnonymous ? 1 : 0,
      oc: data.message.occasion,
      bd: data.message.body,
      cd: data.message.cardDesign,
      ft: data.message.font,
      wx: data.message.waxSeal,
      dt: data.message.createdAt,
    },
  }

  return LZString.compressToEncodedURIComponent(JSON.stringify(compact))
}

export function decodeGiftFromHash(encoded: string): SharedGiftData | null {
  try {
    const jsonStr = LZString.decompressFromEncodedURIComponent(encoded)
    if (!jsonStr) return null
    const parsed = JSON.parse(jsonStr) as CompactGift
    if (parsed.v !== 1 || !Array.isArray(parsed.s) || !parsed.m) return null

    return {
      wrapStyle: parsed.w ?? 'kraft',
      ribbonStyle: parsed.r ?? 'pink-bow',
      stems: parsed.s.map((t, i) => ({
        instanceId: `g-${i}`,
        flowerId: t[0],
        colorId: t[1],
        x: t[2],
        y: t[3],
        scale: t[4],
        rotation: t[5],
        flipX: Boolean(t[6]),
        zIndex: t[7] ?? i + 1,
      })),
      message: {
        recipientName: parsed.m.to ?? '',
        senderName: parsed.m.fr ?? '',
        isAnonymous: Boolean(parsed.m.an),
        occasion: parsed.m.oc ?? '',
        body: parsed.m.bd ?? '',
        cardDesign: parsed.m.cd ?? 'cream-linen',
        font: parsed.m.ft ?? 'caveat',
        waxSeal: parsed.m.wx ?? 'dusty-pink',
        createdAt: parsed.m.dt ?? new Date().toISOString().slice(0, 10),
      },
    }
  } catch {
    return null
  }
}

export function buildShareUrl(data: SharedGiftData): string {
  const token = encodeGiftToHash(data)
  const base = window.location.href.split('#')[0]
  return `${base}#/gift/${token}`
}
