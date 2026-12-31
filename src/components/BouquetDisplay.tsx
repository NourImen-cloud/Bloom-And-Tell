import { FLOWER_MAP, getFlowerVariantSrc } from '../data/flowers'
import type { PlacedStem, RibbonStyleId, WrapStyleId } from '../types'

interface BouquetDisplayProps {
  stems: PlacedStem[]
  wrapStyle: WrapStyleId
  ribbonStyle: RibbonStyleId
  /** Optional blooming entrance animation for preview & recipient reveal */
  animateBloom?: boolean
  /** Increment to replay blooming animation */
  bloomKey?: number
  /** Container aspect class */
  className?: string
  /** Relative stem width scale compared to studio (default 1 = studio size) */
  widthScale?: number
}

/**
 * Hand-drawn watercolor-shaded SVG silk bow or garden twine
 * rendered delicately around the bouquet wrap waist.
 */
export function RibbonBowGraphic({
  style,
  className = '',
}: {
  style: RibbonStyleId
  className?: string
}) {
  if (style === 'none') return null

  if (style === 'sage-twine') {
    return (
      <svg
        viewBox="0 0 220 120"
        className={`pointer-events-none select-none ${className}`}
        fill="none"
        aria-hidden="true"
      >
        {/* Multiple wrapped twine strands */}
        <path d="M52 24 Q110 38 168 23" stroke="#8a7456" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M50 30 Q110 44 170 29" stroke="#756145" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M53 35 Q110 49 167 34" stroke="#9b8566" strokeWidth="2.4" strokeLinecap="round" />
        {/* Twine loops */}
        <path
          d="M108 36 C82 14 55 24 66 44 C75 59 102 45 108 38"
          stroke="#7b6649"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M112 36 C138 14 166 26 155 45 C146 60 118 45 112 38"
          stroke="#7b6649"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Trailing rustic twine tails */}
        <path d="M106 41 C98 68 82 88 73 106" stroke="#8a7456" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M114 41 C124 69 139 90 148 109" stroke="#756145" strokeWidth="2.6" strokeLinecap="round" />
        {/* Tiny knot */}
        <ellipse cx="110" cy="37" rx="7" ry="6" fill="#8b7455" stroke="#5d4a34" strokeWidth="1.2" />
      </svg>
    )
  }

  const isBlue = style === 'blue-bow'
  const light = isBlue ? '#bdd1dd' : '#eac1c5'
  const mid = isBlue ? '#92aebf' : '#d39097'
  const dark = isBlue ? '#607d8e' : '#9f5d66'
  const shade = isBlue ? '#7a98aa' : '#bc7780'

  return (
    <svg
      viewBox="0 0 240 140"
      className={`pointer-events-none select-none drop-shadow-[0_3px_4px_rgba(92,70,54,0.2)] ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Silk waist band */}
      <path
        d="M52 28 Q120 46 188 26 L186 38 Q120 56 54 39 Z"
        fill={mid}
        stroke={dark}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M62 32 Q120 47 178 30" stroke={light} strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />

      {/* Left flowing ribbon tail */}
      <path
        d="M112 42 C102 68 85 95 66 122 L78 117 L83 129 C99 102 110 74 118 44 Z"
        fill={mid}
        stroke={dark}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M112 47 C103 73 91 96 76 116" stroke={light} strokeWidth="1.4" opacity="0.55" strokeLinecap="round" />

      {/* Right flowing ribbon tail */}
      <path
        d="M128 42 C140 69 158 96 176 124 L164 119 L158 131 C143 104 131 75 122 44 Z"
        fill={shade}
        stroke={dark}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M129 48 C139 74 152 97 165 117" stroke={light} strokeWidth="1.2" opacity="0.45" strokeLinecap="round" />

      {/* Left bow loop */}
      <path
        d="M116 36 C92 6 42 4 46 34 C49 58 88 55 116 40 Z"
        fill={mid}
        stroke={dark}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M111 36 C91 18 62 20 62 33 C62 43 89 44 111 38 Z"
        fill={dark}
        opacity="0.28"
      />
      <path d="M58 26 C68 14 88 15 104 28" stroke={light} strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />

      {/* Right bow loop */}
      <path
        d="M124 36 C148 6 198 4 194 34 C191 58 152 55 124 40 Z"
        fill={mid}
        stroke={dark}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M129 36 C149 18 178 20 178 33 C178 43 151 44 129 38 Z"
        fill={dark}
        opacity="0.28"
      />
      <path d="M182 26 C172 14 152 15 136 28" stroke={light} strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />

      {/* Center silk knot */}
      <path
        d="M111 30 C115 26 125 26 129 30 C133 35 131 44 127 46 C122 49 117 49 113 46 C109 43 107 35 111 30 Z"
        fill={light}
        stroke={dark}
        strokeWidth="1.3"
      />
      <path d="M112 37 Q120 40 128 37" stroke={dark} strokeWidth="1" opacity="0.4" />
    </svg>
  )
}

/** Back & front decorative wrap layers shared by Studio and Display */
export function WrapBackLayer({
  wrapStyle,
  animate = false,
}: {
  wrapStyle: WrapStyleId
  animate?: boolean
}) {
  if (wrapStyle === 'none') return null

  if (wrapStyle === 'kraft') {
    return (
      <div className="pointer-events-none select-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[52%] max-w-[295px]">
        <img
          src="/images/wraps/kraft.png"
          alt=""
          draggable={false}
          style={animate ? { animationDelay: '0.05s' } : undefined}
          className={`w-full h-auto object-contain opacity-95 drop-shadow-[0_10px_18px_rgba(92,70,54,0.14)] ${
            animate ? 'animate-wrap-unfold' : ''
          }`}
        />
      </div>
    )
  }

  if (wrapStyle === 'linen') {
    return (
      <div className="pointer-events-none select-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[54%] max-w-[305px]">
        <img
          src="/images/wraps/linen.png"
          alt=""
          draggable={false}
          style={animate ? { animationDelay: '0.05s' } : undefined}
          className={`w-full h-auto object-contain opacity-95 drop-shadow-[0_10px_18px_rgba(92,70,54,0.14)] ${
            animate ? 'animate-wrap-unfold' : ''
          }`}
        />
      </div>
    )
  }

  if (wrapStyle === 'gingham') {
    return (
      <div className="pointer-events-none select-none absolute left-1/2 top-[57%] -translate-x-1/2 -translate-y-1/2 w-[54%] max-w-[305px]">
        <div
          style={{
            clipPath: 'polygon(14% 8%, 50% 0%, 86% 8%, 94% 36%, 62% 98%, 38% 98%, 6% 36%)',
            ...(animate ? { animationDelay: '0.05s' } : {}),
          }}
          className={`w-full aspect-[3/3.35] bg-sage-plaid-mini border border-[#8fa181]/60 paper-shadow-sm ${
            animate ? 'animate-wrap-unfold' : ''
          }`}
        >
          <div className="w-full h-full bg-gradient-to-b from-[#fcf9f2]/15 via-transparent to-[#5c4636]/15" />
        </div>
      </div>
    )
  }

  // Love letter envelope back
  return (
    <div className="pointer-events-none select-none absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 w-[62%] max-w-[355px]">
      <div
        style={animate ? { animationDelay: '0.05s' } : undefined}
        className={`w-full aspect-[4/3.1] ${animate ? 'animate-wrap-unfold' : ''}`}
      >
        {/* Open upper envelope flap */}
        <div
          style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}
          className="w-full h-[54%] bg-[#e9dcc6] border border-[#c8b69b]"
        />
        {/* Inside envelope shadow pocket */}
        <div className="w-full h-[64%] -mt-[14%] bg-[#dfd0b7] border border-[#c5b397] rounded-b-md shadow-inner" />
      </div>
    </div>
  )
}

export function WrapFrontLayer({
  wrapStyle,
  ribbonStyle,
  animate = false,
}: {
  wrapStyle: WrapStyleId
  ribbonStyle: RibbonStyleId
  animate?: boolean
}) {
  if (wrapStyle === 'none' && ribbonStyle === 'none') return null

  return (
    <>
      {wrapStyle === 'kraft' && (
        <div className="pointer-events-none select-none absolute left-1/2 top-[68%] -translate-x-1/2 -translate-y-1/2 w-[45%] max-w-[260px] z-20">
          <div
            style={{
              clipPath: 'polygon(14% 0%, 50% 18%, 86% 0%, 60% 100%, 40% 100%)',
              background: 'linear-gradient(155deg, rgba(211,179,138,0.88) 0%, rgba(190,152,107,0.92) 60%, rgba(162,126,84,0.94) 100%)',
              ...(animate ? { animationDelay: '0.16s' } : {}),
            }}
            className={`w-full aspect-[1/0.86] border-t border-[#b18c62]/60 ${
              animate ? 'animate-wrap-unfold' : ''
            }`}
          />
        </div>
      )}

      {wrapStyle === 'linen' && (
        <div className="pointer-events-none select-none absolute left-1/2 top-[68%] -translate-x-1/2 -translate-y-1/2 w-[46%] max-w-[265px] z-20">
          <div
            style={{
              clipPath: 'polygon(13% 0%, 50% 19%, 87% 0%, 61% 100%, 39% 100%)',
              background: 'linear-gradient(155deg, rgba(252,248,240,0.92) 0%, rgba(239,229,210,0.94) 65%, rgba(220,206,184,0.94) 100%)',
              ...(animate ? { animationDelay: '0.16s' } : {}),
            }}
            className={`w-full aspect-[1/0.86] ${animate ? 'animate-wrap-unfold' : ''}`}
          />
        </div>
      )}

      {wrapStyle === 'gingham' && (
        <div className="pointer-events-none select-none absolute left-1/2 top-[68%] -translate-x-1/2 -translate-y-1/2 w-[45%] max-w-[260px] z-20">
          <div
            style={{
              clipPath: 'polygon(14% 0%, 50% 17%, 86% 0%, 62% 100%, 38% 100%)',
              ...(animate ? { animationDelay: '0.16s' } : {}),
            }}
            className={`w-full aspect-[1/0.86] bg-sage-plaid-mini ${
              animate ? 'animate-wrap-unfold' : ''
            }`}
          >
            <div className="w-full h-full bg-gradient-to-br from-[#ffffff]/15 via-transparent to-[#5c4636]/20" />
          </div>
        </div>
      )}

      {wrapStyle === 'envelope' && (
        <div className="pointer-events-none select-none absolute left-1/2 top-[72%] -translate-x-1/2 -translate-y-1/2 w-[62%] max-w-[355px] z-20">
          <div
            style={animate ? { animationDelay: '0.16s' } : undefined}
            className={`w-full aspect-[4/2.05] rounded-b-md overflow-hidden paper-shadow ${
              animate ? 'animate-wrap-unfold' : ''
            }`}
          >
            <div className="w-full h-full bg-[#f7efe0] border border-[#c8b69b] relative">
              <div
                style={{ clipPath: 'polygon(0 0, 56% 52%, 0 100%)' }}
                className="absolute inset-0 bg-[#f0e4cf]"
              />
              <div
                style={{ clipPath: 'polygon(100% 0, 44% 52%, 100% 100%)' }}
                className="absolute inset-0 bg-[#eee1c9]"
              />
              <div
                style={{ clipPath: 'polygon(0 100%, 50% 34%, 100% 100%)' }}
                className="absolute inset-0 bg-[#faf4e8] border-t border-[#d8c7ad]"
              />
            </div>
          </div>
        </div>
      )}

      {ribbonStyle !== 'none' && (
        <div
          className={`pointer-events-none select-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 ${
            wrapStyle === 'envelope' ? 'top-[76%] w-[34%] max-w-[180px]' : 'top-[71%] w-[35%] max-w-[185px]'
          }`}
        >
          <div
            style={animate ? { animationDelay: '0.85s' } : undefined}
            className={animate ? 'animate-wrap-unfold' : ''}
          >
            <RibbonBowGraphic style={ribbonStyle} className="w-full h-auto" />
          </div>
        </div>
      )}
    </>
  )
}

export function BouquetDisplay({
  stems,
  wrapStyle,
  ribbonStyle,
  animateBloom = false,
  bloomKey = 0,
  className = '',
  widthScale = 1,
}: BouquetDisplayProps) {
  // Sort foliage first in bloom sequence so greenery unfurls before blooms
  const ordered = [...stems].sort((a, b) => a.zIndex - b.zIndex)
  const bloomOrder = [...stems].sort((a, b) => {
    const catA = FLOWER_MAP[a.flowerId]?.category === 'foliage' ? 0 : 1
    const catB = FLOWER_MAP[b.flowerId]?.category === 'foliage' ? 0 : 1
    if (catA !== catB) return catA - catB
    return a.zIndex - b.zIndex
  })
  const bloomDelayMap = new Map<string, number>()
  bloomOrder.forEach((s, idx) => {
    bloomDelayMap.set(s.instanceId, 0.28 + idx * 0.14)
  })

  return (
    <div
      key={bloomKey}
      className={`relative w-full aspect-[4/4.25] select-none overflow-visible ${
        animateBloom ? 'animate-gentle-sway' : ''
      } ${className}`}
    >
      {/* Back wrap layer */}
      <WrapBackLayer wrapStyle={wrapStyle} animate={animateBloom} />

      {/* Flower & foliage stems */}
      {ordered.map((stem) => {
        const flower = FLOWER_MAP[stem.flowerId]
        if (!flower) return null
        const src = getFlowerVariantSrc(stem.flowerId, stem.colorId)
        const basePct = (flower.baseWidth / 540) * 100 * widthScale
        const delay = bloomDelayMap.get(stem.instanceId) ?? 0.3
        const flipFactor = stem.flipX ? -1 : 1

        return (
          <div
            key={stem.instanceId}
            style={{
              left: `${stem.x}%`,
              top: `${stem.y}%`,
              width: `${basePct}%`,
              zIndex: 10 + stem.zIndex,
              ...(animateBloom
                ? {
                    ['--stem-scale' as string]: `${stem.scale}`,
                    ['--stem-rot' as string]: `${stem.rotation}deg`,
                    ['--bloom-start-rot' as string]: `${stem.rotation - 18}deg`,
                    animation: `bloomIn 0.85s cubic-bezier(0.22, 1.18, 0.36, 1) ${delay}s both`,
                  }
                : {
                    transform: `translate(-50%, -50%) scale(${stem.scale}) rotate(${stem.rotation}deg)`,
                  }),
            }}
            className="absolute pointer-events-none origin-center"
          >
            <img
              src={src}
              alt={flower.name}
              draggable={false}
              style={{ transform: `scaleX(${flipFactor})` }}
              className="w-full h-auto block drop-shadow-[0_3px_6px_rgba(92,70,54,0.12)]"
            />
          </div>
        )
      })}

      {/* Front wrap pocket + bow */}
      <WrapFrontLayer wrapStyle={wrapStyle} ribbonStyle={ribbonStyle} animate={animateBloom} />
    </div>
  )
}
