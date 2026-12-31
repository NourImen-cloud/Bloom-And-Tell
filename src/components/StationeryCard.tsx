import { CARD_FONTS } from '../data/cards'
import type { GiftMessage } from '../types'
import { WaxSeal } from './WaxSeal'

interface StationeryCardProps {
  message: GiftMessage
  className?: string
}

export function StationeryCard({ message, className = '' }: StationeryCardProps) {
  const fontMeta = CARD_FONTS.find((f) => f.id === message.font) ?? CARD_FONTS[0]

  const isGingham = message.cardDesign === 'sage-gingham'
  const isPostcard = message.cardDesign === 'powder-postcard'
  const isPink = message.cardDesign === 'dusty-scrapbook'
  const isHerbarium = message.cardDesign === 'herbarium'

  const outerClass = isGingham
    ? 'bg-sage-plaid-mini p-4 sm:p-5 border border-[#8fa181]'
    : isPostcard
      ? 'bg-blue-plaid-mini p-4 sm:p-5 border border-[#8ea8b8]'
      : isPink
        ? 'bg-pink-plaid-mini p-4 sm:p-5 border border-[#cf969d]'
        : 'bg-transparent p-0'

  const innerSurface = isHerbarium
    ? 'bg-parchment-journal border border-[#c8b69b]'
    : 'bg-stationery-lined border border-[#d5c6af]'

  const formattedDate = (() => {
    try {
      const d = new Date(message.createdAt + 'T12:00:00')
      return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    } catch {
      return message.createdAt
    }
  })()

  return (
    <div className={`relative rounded-[4px] paper-shadow ${outerClass} ${className}`}>
      {/* Corner washi tape charm */}
      {isPink && (
        <div
          className="washi-tape washi-tape-pink absolute -top-2.5 left-8 w-16 h-5 -rotate-3 z-10"
          aria-hidden="true"
        />
      )}
      {isPostcard && (
        <div
          className="washi-tape washi-tape-blue absolute -top-2.5 right-10 w-16 h-5 rotate-2 z-10"
          aria-hidden="true"
        />
      )}
      {!isGingham && !isPostcard && !isPink && (
        <div
          className="washi-tape washi-tape-sage absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 -rotate-1 z-10"
          aria-hidden="true"
        />
      )}

      <div className={`relative ${innerSurface} rounded-[3px] px-6 py-7 sm:px-9 sm:py-9 overflow-hidden`}>
        {/* Delicate inner frame line for classic cream linen */}
        {message.cardDesign === 'cream-linen' && (
          <div
            className="pointer-events-none absolute inset-3 border border-[#c9b79f]/65 rounded-[2px]"
            aria-hidden="true"
          />
        )}

        {/* Top row: Occasion stamp & date */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="font-hand text-[14px] text-[#8d745d] tracking-wide">{formattedDate}</p>
            {message.recipientName.trim() ? (
              <p className={`${fontMeta.familyClass} text-2xl sm:text-[27px] text-[#5c4636] mt-0.5`}>
                Dear {message.recipientName.trim()},
              </p>
            ) : (
              <p className={`${fontMeta.familyClass} text-2xl sm:text-[27px] text-[#8a705b] mt-0.5 italic`}>
                Dear friend,
              </p>
            )}
          </div>

          {message.occasion && (
            <div className="postage-stamp shrink-0 bg-[#fbf7ef] px-2.5 py-1.5 rotate-2 text-center">
              <span className="block font-hand text-[12px] leading-tight uppercase tracking-wider text-[#a9636c]">
                {message.occasion}
              </span>
              <span className="block font-serif italic text-[11px] text-[#82654d] mt-0.5">
                Bloom &amp; Tell
              </span>
            </div>
          )}
        </div>

        {/* Message body */}
        <div className="min-h-[120px] sm:min-h-[145px]">
          <p
            className={`${fontMeta.familyClass} text-[#4f3b2d] whitespace-pre-wrap ${
              message.font === 'caveat'
                ? 'text-[27px] sm:text-[31px] leading-[1.35]'
                : message.font === 'patrick'
                  ? 'text-[20px] sm:text-[22px] leading-[1.55]'
                  : 'text-[21px] sm:text-[24px] leading-[1.55]'
            }`}
          >
            {message.body.trim() ||
              'Just a little reminder that you make the world more beautiful. I hope these flowers make you smile.'}
          </p>
        </div>

        {/* Signature & Wax Seal */}
        <div className="mt-8 pt-4 flex items-end justify-between gap-4 border-t border-[#e2d4be]/70">
          <div>
            <p className="font-hand text-[15px] text-[#8a705a]">With warmth,</p>
            <p className={`${fontMeta.familyClass} text-[26px] sm:text-[28px] text-[#5c4636] leading-tight`}>
              {message.isAnonymous
                ? 'Someone who cares for you'
                : message.senderName.trim() || 'A friend'}
            </p>
          </div>
          <WaxSeal color={message.waxSeal} size="md" className="-rotate-6 shrink-0" />
        </div>
      </div>
    </div>
  )
}
