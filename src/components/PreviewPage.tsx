import { useState } from 'react'
import { ArrowLeft, Flower2, PenTool, Play, Send } from 'lucide-react'
import type { GiftMessage, PlacedStem, RibbonStyleId, WrapStyleId } from '../types'
import { BouquetDisplay } from './BouquetDisplay'
import { MeaningCard } from './MeaningCard'
import { StationeryCard } from './StationeryCard'

interface PreviewPageProps {
  stems: PlacedStem[]
  wrapStyle: WrapStyleId
  ribbonStyle: RibbonStyleId
  message: GiftMessage
  onEditBouquet: () => void
  onEditMessage: () => void
  onCreateShareLink: () => void
}

export function PreviewPage({
  stems,
  wrapStyle,
  ribbonStyle,
  message,
  onEditBouquet,
  onEditMessage,
  onCreateShareLink,
}: PreviewPageProps) {
  const [animateBloom, setAnimateBloom] = useState(false)
  const [bloomKey, setBloomKey] = useState(0)

  const replayBloom = () => {
    setAnimateBloom(true)
    setBloomKey((k) => k + 1)
  }

  return (
    /* Strategic Plaid Signature: Final Gift framed by lush sage gingham! */
    <div className="min-h-[calc(100vh-4.5rem)] bg-sage-plaid relative py-10 sm:py-14 px-4 sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(252,249,242,0.18)_0%,rgba(92,70,54,0.15)_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Top Banner */}
        <div className="bg-cream-paper deckled-edge paper-shadow px-5 py-4 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="font-hand text-[15px] text-[#84664e]">stage 5 · final keepsake preview</p>
            <h1 className="font-serif text-3xl font-semibold text-[#5c4636]">
              Your Finished Creation
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onEditBouquet}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#fcf9f2] hover:bg-[#f2e8d7] border border-[#d4c4aa] font-hand text-[16px] text-[#5c4636] cursor-pointer"
            >
              <Flower2 className="w-3.5 h-3.5" />
              <span>Edit Bouquet</span>
            </button>
            <button
              type="button"
              onClick={onEditMessage}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#fcf9f2] hover:bg-[#f2e8d7] border border-[#d4c4aa] font-hand text-[16px] text-[#5c4636] cursor-pointer"
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Edit Message</span>
            </button>
            <button
              type="button"
              onClick={onCreateShareLink}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#a9636c] hover:bg-[#935159] text-[#fcf9f2] font-hand text-[18px] paper-shadow-sm cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Seal &amp; Share Gift</span>
            </button>
          </div>
        </div>

        {/* Gingham-Framed Bouquet + Stationery Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center mb-8">
          <div className="lg:col-span-6 relative">
            <div className="bg-cream-paper deckled-edge paper-shadow-lg p-5 sm:p-7 relative">
              <div
                className="washi-tape washi-tape-pink absolute -top-3 left-10 w-20 h-5 -rotate-3"
                aria-hidden="true"
              />
              <div
                className="washi-tape washi-tape-blue absolute -top-3 right-10 w-20 h-5 rotate-2"
                aria-hidden="true"
              />

              <div className="overflow-hidden pb-2">
                <BouquetDisplay
                  stems={stems}
                  wrapStyle={wrapStyle}
                  ribbonStyle={ribbonStyle}
                  animateBloom={animateBloom}
                  bloomKey={bloomKey}
                />
              </div>

              <div className="mt-4 text-center relative z-30">
                <button
                  type="button"
                  onClick={replayBloom}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#e3e8dc] hover:bg-[#d6e0cd] border border-[#a9b99d] text-[#45553b] font-hand text-[16px] cursor-pointer transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch it bloom open</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <StationeryCard message={message} />

            <div className="bg-cream-paper deckled-edge paper-shadow-sm p-5 text-center">
              <p className="font-hand text-[17px] text-[#6d5645]">
                Ready to send this digital bouquet to{' '}
                <strong className="text-[#5c4636]">
                  {message.recipientName.trim() || 'someone special'}
                </strong>
                ?
              </p>
              <button
                type="button"
                onClick={onCreateShareLink}
                className="mt-3 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#5d6f52] hover:bg-[#4b5c41] text-[#fcf9f2] font-hand text-[20px] paper-shadow-sm cursor-pointer transition-all hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4" />
                <span>Generate Shareable Blooming Link</span>
              </button>
            </div>
          </div>
        </div>

        {/* Flower Meaning Breakdown */}
        <MeaningCard flowerIds={stems.map((s) => s.flowerId)} />

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={onEditMessage}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#fcf9f2]/95 border border-[#d4c4aa] font-hand text-[17px] text-[#5c4636] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Message Editor</span>
          </button>
        </div>
      </div>
    </div>
  )
}
