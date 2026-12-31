import { useEffect, useState } from 'react'
import { Download, Flower2, RotateCcw } from 'lucide-react'
import { downloadKeepsakePng } from '../utils/exportKeepsake'
import type { SharedGiftData } from '../utils/shareLink'
import { BouquetDisplay } from './BouquetDisplay'
import { MeaningCard } from './MeaningCard'
import { StationeryCard } from './StationeryCard'
import { WaxSeal } from './WaxSeal'

interface GiftRecipientPageProps {
  gift: SharedGiftData
  onCreateOwn: () => void
}

const PETALS = [
  { left: '8%', delay: '0s', dur: '11s', size: 12, color: '#e8bcc0' },
  { left: '19%', delay: '2.2s', dur: '13s', size: 10, color: '#f3e7cf' },
  { left: '34%', delay: '0.8s', dur: '10.5s', size: 13, color: '#d89ca2' },
  { left: '52%', delay: '3.1s', dur: '12.5s', size: 9, color: '#bfd2dd' },
  { left: '68%', delay: '1.4s', dur: '11.5s', size: 12, color: '#ecc8cc' },
  { left: '82%', delay: '2.8s', dur: '13.5s', size: 11, color: '#c7d3bc' },
  { left: '92%', delay: '0.4s', dur: '12s', size: 10, color: '#f2e3b6' },
]

export function GiftRecipientPage({ gift, onCreateOwn }: GiftRecipientPageProps) {
  const [opened, setOpened] = useState(false)
  const [showNote, setShowNote] = useState(false)
  const [bloomKey, setBloomKey] = useState(0)
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    if (!opened) return
    const timer = window.setTimeout(() => setShowNote(true), 1250)
    return () => window.clearTimeout(timer)
  }, [opened, bloomKey])

  const handleOpen = () => {
    setOpened(true)
    setShowNote(false)
    setBloomKey((k) => k + 1)
  }

  const handleReplay = () => {
    setShowNote(false)
    setBloomKey((k) => k + 1)
    window.setTimeout(() => setShowNote(true), 1250)
  }

  const handleSave = async () => {
    setExporting(true)
    try {
      await downloadKeepsakePng(gift)
    } finally {
      setExporting(false)
    }
  }

  const recipientLabel = gift.message.recipientName.trim() || 'you'
  const senderLabel = gift.message.isAnonymous
    ? 'Someone who cares for you'
    : gift.message.senderName.trim() || 'a friend'

  return (
    <div className="min-h-screen bg-sage-plaid relative overflow-hidden px-4 sm:px-6 py-10 sm:py-16">
      {/* Gentle drifting pastel petals once opened */}
      {opened && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-10" aria-hidden="true">
          {PETALS.map((p, i) => (
            <span
              key={i}
              style={{
                left: p.left,
                top: '-24px',
                width: `${p.size}px`,
                height: `${p.size * 0.72}px`,
                backgroundColor: p.color,
                borderRadius: '60% 40% 60% 40%',
                animation: `floatPetal ${p.dur} ease-in-out ${p.delay} infinite`,
              }}
              className="absolute opacity-80"
            />
          ))}
        </div>
      )}

      {!opened ? (
        /* ===== Sealed Vintage Envelope Moment ===== */
        <div className="min-h-[82vh] flex flex-col items-center justify-center relative z-20">
          <div className="text-center mb-7">
            <p className="font-hand text-[17px] tracking-widest uppercase text-[#4d5d43] bg-[#fcf9f2]/88 px-4 py-1 rounded-full inline-block border border-[#bdcbb1]">
              Bloom &amp; Tell · A Digital Bouquet
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className="animate-envelope-float group relative w-full max-w-[440px] aspect-[4/2.75] bg-[#f8f0df] deckled-edge paper-shadow-lg cursor-pointer transition-transform hover:scale-[1.02] focus:outline-none"
            aria-label="Open bouquet envelope"
          >
            {/* Subtle plaid liner peek at envelope bottom */}
            <div className="absolute inset-3 border border-dashed border-[#cdbca1]/80 rounded-[2px] pointer-events-none" />

            {/* Top envelope triangle flap */}
            <div
              style={{ clipPath: 'polygon(0 0, 50% 60%, 100% 0)' }}
              className="absolute inset-0 bg-[#efe3cd] border-b border-[#d4c2a5] transition-transform duration-500 origin-top group-hover:-rotate-x-6"
            />

            {/* Recipient handwritten calligraphy */}
            <div className="absolute inset-x-0 bottom-7 sm:bottom-9 text-center px-6">
              <p className="font-hand text-[16px] text-[#8a705b]">specially arranged for</p>
              <p className="font-script text-4xl sm:text-5xl text-[#5c4636] leading-none mt-0.5">
                {recipientLabel}
              </p>
              <p className="font-serif italic text-[16px] text-[#7c624e] mt-2">
                from {senderLabel}
              </p>
            </div>

            {/* Wax seal button in center */}
            <div className="absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 z-20">
              <WaxSeal
                color={gift.message.waxSeal}
                size="lg"
                className="group-hover:scale-110 transition-transform"
              />
            </div>

            {/* Postage stamp top right */}
            <div className="postage-stamp absolute top-4 right-5 bg-[#fcf9f2] px-2 py-1 rotate-3 text-center">
              <span className="block font-hand text-[11px] uppercase text-[#a9636c]">
                {gift.message.occasion || 'with care'}
              </span>
            </div>
          </button>

          <p className="mt-8 font-hand text-[20px] text-[#45553b] bg-[#fcf9f2]/92 px-5 py-1.5 rounded-full border border-[#bccab1] paper-shadow-sm">
            Tap the wax seal to open your flowers ✨
          </p>
        </div>
      ) : (
        /* ===== Blooming Presentation & Handwritten Note Reveal ===== */
        <div className="relative z-20 mx-auto max-w-5xl">
          <div className="text-center mb-8">
            <div className="inline-block bg-[#fcf9f2]/92 px-5 py-1.5 rounded-full border border-[#c5d1bc] paper-shadow-sm">
              <p className="font-hand text-[17px] text-[#5d6f52]">
                A bouquet arranged especially for{' '}
                <strong className="text-[#45553b]">{recipientLabel}</strong>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center mb-8">
            {/* Blooming Bouquet Frame */}
            <div className="lg:col-span-6">
              <div className="relative bg-cream-paper deckled-edge paper-shadow-lg p-5 sm:p-7 overflow-visible">
                <div
                  className="washi-tape washi-tape-pink absolute -top-3 left-10 w-24 h-5 -rotate-3 z-20"
                  aria-hidden="true"
                />
                <div
                  className="washi-tape washi-tape-blue absolute -top-3 right-10 w-24 h-5 rotate-2 z-20"
                  aria-hidden="true"
                />

                <div className="overflow-hidden">
                  <BouquetDisplay
                    stems={gift.stems}
                    wrapStyle={gift.wrapStyle}
                    ribbonStyle={gift.ribbonStyle}
                    animateBloom
                    bloomKey={bloomKey}
                  />
                </div>
              </div>
            </div>

            {/* Revealed Stationery Note */}
            <div className="lg:col-span-6">
              {showNote ? (
                <div className="animate-note-reveal space-y-5">
                  <StationeryCard message={gift.message} />

                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#fcf9f2] hover:bg-[#f2e8d7] border border-[#d4c4aa] font-hand text-[17px] text-[#5c4636] cursor-pointer paper-shadow-sm"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Replay Bloom</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={exporting}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#fcf9f2] hover:bg-[#f2e8d7] border border-[#d4c4aa] font-hand text-[17px] text-[#5c4636] cursor-pointer paper-shadow-sm"
                    >
                      <Download className="w-4 h-4" />
                      <span>{exporting ? 'Saving…' : 'Save Keepsake'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={onCreateOwn}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#5d6f52] hover:bg-[#4b5c41] text-[#fcf9f2] font-hand text-[17px] cursor-pointer paper-shadow-sm"
                    >
                      <Flower2 className="w-4 h-4" />
                      <span>Arrange One Back</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-14 bg-[#fcf9f2]/80 deckled-edge paper-shadow-sm">
                  <p className="font-script text-4xl text-[#7a5a47] animate-pulse">
                    Your flowers are blooming…
                  </p>
                </div>
              )}
            </div>
          </div>

          {showNote && (
            <div className="animate-note-reveal" style={{ animationDelay: '0.2s' }}>
              <MeaningCard flowerIds={gift.stems.map((s) => s.flowerId)} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
