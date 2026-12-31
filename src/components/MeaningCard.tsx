import { buildMeaningSummary } from '../data/flowers'

interface MeaningCardProps {
  flowerIds: string[]
  compact?: boolean
  className?: string
}

export function MeaningCard({ flowerIds, compact = false, className = '' }: MeaningCardProps) {
  const { uniqueFlowers, poeticLine } = buildMeaningSummary(flowerIds)

  if (uniqueFlowers.length === 0) return null

  return (
    <div
      className={`relative bg-cream-paper deckled-edge paper-shadow-sm ${
        compact ? 'p-4' : 'p-6 sm:p-7'
      } ${className}`}
    >
      {/* Decorative small sage gingham tape strip */}
      <div
        className="washi-tape bg-sage-plaid-mini absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 -rotate-1"
        aria-hidden="true"
      />

      <div className="text-center mb-4">
        <p className="font-hand text-sm tracking-widest uppercase text-[#82654d]">
          botanical notes
        </p>
        <h3 className={`font-serif font-semibold text-[#5c4636] ${compact ? 'text-xl' : 'text-2xl sm:text-3xl'}`}>
          The Language of Your Flowers
        </h3>
        <p className={`font-script text-[#6d5240] mt-1.5 leading-snug ${compact ? 'text-xl' : 'text-2xl'}`}>
          “{poeticLine}”
        </p>
      </div>

      <div
        className={`grid gap-2.5 ${
          compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {uniqueFlowers.map((flower) => (
          <div
            key={flower.id}
            className="flex items-center gap-3 p-2.5 rounded-lg bg-[#fcf9f2]/80 border border-[#e3d7c3]"
          >
            <div className="w-11 h-11 shrink-0 flex items-center justify-center rounded-md bg-[#f5ecdc]/70 p-1">
              <img
                src={flower.colors[0].src}
                alt={flower.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="font-serif font-semibold text-[16px] text-[#5c4636] leading-tight truncate">
                {flower.name}
              </p>
              <p className="font-hand text-[14px] text-[#7a604b] leading-tight mt-0.5">
                {flower.tagline}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
