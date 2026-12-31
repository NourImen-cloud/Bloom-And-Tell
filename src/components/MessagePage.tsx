import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import {
  CARD_DESIGNS,
  CARD_FONTS,
  MESSAGE_PROMPTS,
  OCCASION_TAGS,
  WAX_SEALS,
} from '../data/cards'
import type { GiftMessage, PlacedStem, RibbonStyleId, WrapStyleId } from '../types'
import { BouquetDisplay } from './BouquetDisplay'
import { StationeryCard } from './StationeryCard'

interface MessagePageProps {
  stems: PlacedStem[]
  wrapStyle: WrapStyleId
  ribbonStyle: RibbonStyleId
  message: GiftMessage
  onChangeMessage: (next: GiftMessage) => void
  onBack: () => void
  onPreview: () => void
}

export function MessagePage({
  stems,
  wrapStyle,
  ribbonStyle,
  message,
  onChangeMessage,
  onBack,
  onPreview,
}: MessagePageProps) {
  const update = (patch: Partial<GiftMessage>) => onChangeMessage({ ...message, ...patch })

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-parchment-journal py-8 sm:py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-hand text-[15px] text-[#84664e] tracking-wide">
              stage 4 · stationery desk
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#5c4636] leading-tight">
              Write a Personal Message
            </h1>
            <p className="font-script text-[25px] text-[#7a5a47] mt-1">
              Tuck a few heartfelt words beside your flowers.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#fcf9f2] hover:bg-[#f2e8d7] border border-[#d4c4aa] font-hand text-[17px] text-[#5c4636] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Edit Bouquet</span>
            </button>
            <button
              type="button"
              onClick={onPreview}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#5d6f52] hover:bg-[#4a5a40] text-[#fcf9f2] font-hand text-[18px] paper-shadow-sm cursor-pointer"
            >
              <span>Preview Final Gift</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* ===== LEFT: Live Stationery Preview + Mini Bouquet ===== */}
          <div className="lg:col-span-6 space-y-5 lg:sticky lg:top-24">
            <StationeryCard message={message} />

            <div className="bg-cream-paper deckled-edge paper-shadow-sm p-4 flex items-center gap-4">
              <div className="w-28 sm:w-32 shrink-0">
                <BouquetDisplay
                  stems={stems}
                  wrapStyle={wrapStyle}
                  ribbonStyle={ribbonStyle}
                />
              </div>
              <div className="min-w-0">
                <p className="font-hand text-[14px] uppercase tracking-wider text-[#927a64]">
                  paired bouquet
                </p>
                <p className="font-serif text-xl font-semibold text-[#5c4636]">
                  {stems.length} hand-arranged {stems.length === 1 ? 'stem' : 'stems'}
                </p>
                <p className="font-sans text-[13px] text-[#7c6552] mt-1">
                  Your card and bouquet will appear together on a sage gingham keepsake frame.
                </p>
              </div>
            </div>
          </div>

          {/* ===== RIGHT: Stationery Customization Controls ===== */}
          <div className="lg:col-span-6 bg-cream-paper deckled-edge paper-shadow p-5 sm:p-7 space-y-6">
            {/* Recipient & Sender */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-hand text-[17px] text-[#5c4636] mb-1">
                  For (Recipient’s Name)
                </label>
                <input
                  type="text"
                  value={message.recipientName}
                  onChange={(e) => update({ recipientName: e.target.value })}
                  placeholder="e.g. Clara"
                  maxLength={40}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#fcf9f2] border border-[#d2c3aa] text-[#5c4636] font-sans text-sm focus:outline-none focus:border-[#8fa181]"
                />
              </div>

              <div>
                <label className="block font-hand text-[17px] text-[#5c4636] mb-1">
                  From (Your Name)
                </label>
                <input
                  type="text"
                  value={message.senderName}
                  onChange={(e) => update({ senderName: e.target.value })}
                  disabled={message.isAnonymous}
                  placeholder="e.g. Sarah"
                  maxLength={40}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#fcf9f2] border border-[#d2c3aa] text-[#5c4636] font-sans text-sm focus:outline-none focus:border-[#8fa181] disabled:opacity-50"
                />
                <label className="mt-1.5 inline-flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={message.isAnonymous}
                    onChange={(e) => update({ isAnonymous: e.target.checked })}
                    className="accent-[#5d6f52]"
                  />
                  <span className="font-hand text-[15px] text-[#7c6552]">
                    Send anonymously
                  </span>
                </label>
              </div>
            </div>

            {/* Occasion Stamp */}
            <div>
              <label className="block font-hand text-[17px] text-[#5c4636] mb-1.5">
                Occasion Stamp
              </label>
              <div className="flex flex-wrap gap-1.5">
                {OCCASION_TAGS.map((tag) => {
                  const active = message.occasion === tag
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => update({ occasion: active ? '' : tag })}
                      className={`px-3 py-1 rounded-full font-hand text-[15px] border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#edd4d6] border-[#c2838a] text-[#7e4148]'
                          : 'bg-[#fcf9f2] border-[#d6c7b0] text-[#6d5645] hover:bg-[#f2e8d7]'
                      }`}
                    >
                      {tag}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Message Body + Prompt Inspiration */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="font-hand text-[17px] text-[#5c4636]">
                  Your Handwritten Note
                </label>
                <span className="font-sans text-[12px] text-[#9b8572]">
                  {message.body.length}/380
                </span>
              </div>
              <textarea
                rows={4}
                maxLength={380}
                value={message.body}
                onChange={(e) => update({ body: e.target.value })}
                placeholder="Write something tender, warm, or joyful..."
                className="w-full px-4 py-3 rounded-lg bg-[#fcf9f2] border border-[#d2c3aa] text-[#5c4636] font-sans text-[14.5px] leading-relaxed focus:outline-none focus:border-[#8fa181] resize-none"
              />

              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="font-hand text-[14px] text-[#8a705b] inline-flex items-center gap-1 mr-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#a9636c]" />
                  Ideas:
                </span>
                {MESSAGE_PROMPTS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => update({ body: p.text, occasion: p.occasion })}
                    className="px-2.5 py-0.5 rounded-full bg-[#f4ebdc] hover:bg-[#eadcc5] border border-[#d6c7b0] font-hand text-[14px] text-[#6d5645] cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Card Design */}
            <div>
              <label className="block font-hand text-[17px] text-[#5c4636] mb-2">
                Stationery Paper Design
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {CARD_DESIGNS.map((design) => {
                  const active = message.cardDesign === design.id
                  return (
                    <button
                      key={design.id}
                      type="button"
                      onClick={() => update({ cardDesign: design.id })}
                      className={`text-left p-2.5 rounded-lg border transition-all cursor-pointer ${
                        active
                          ? 'ring-2 ring-[#5d6f52] border-[#5d6f52] bg-[#fcf9f2]'
                          : 'border-[#d6c7b0] bg-[#fcf9f2] hover:border-[#ab9a83]'
                      }`}
                    >
                      <div className={`h-10 rounded-[3px] border mb-1.5 ${design.previewClass}`} />
                      <p className="font-hand text-[15px] text-[#5c4636] leading-tight">
                        {design.label}
                      </p>
                      <p className="font-sans text-[11px] text-[#8a705b]">{design.subtitle}</p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Handwritten Font & Wax Seal */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#e5d9c5]">
              <div>
                <label className="block font-hand text-[17px] text-[#5c4636] mb-2">
                  Handwriting Font
                </label>
                <div className="space-y-1.5">
                  {CARD_FONTS.map((f) => {
                    const active = message.font === f.id
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => update({ font: f.id })}
                        className={`w-full text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer flex items-center justify-between ${
                          active
                            ? 'bg-[#e3e8dc] border-[#7f9372] text-[#45553b]'
                            : 'bg-[#fcf9f2] border-[#dfd0b8] text-[#5c4636] hover:bg-[#f2e8d7]'
                        }`}
                      >
                        <span className={`${f.familyClass} text-[20px] leading-none`}>
                          {f.sample}
                        </span>
                        <span className="font-sans text-[11px] text-[#8a705b]">{f.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label className="block font-hand text-[17px] text-[#5c4636] mb-2">
                  Wax Seal Shade
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {WAX_SEALS.map((seal) => {
                    const active = message.waxSeal === seal.id
                    return (
                      <button
                        key={seal.id}
                        type="button"
                        onClick={() => update({ waxSeal: seal.id })}
                        title={seal.label}
                        className={`w-10 h-10 rounded-full cursor-pointer transition-transform ${
                          active
                            ? 'ring-2 ring-[#5c4636] ring-offset-2 ring-offset-[#fbf7ef] scale-110'
                            : 'hover:scale-105'
                        }`}
                        style={{
                          background: `radial-gradient(circle at 34% 30%, color-mix(in srgb, ${seal.bg} 82%, white 18%), ${seal.bg} 60%, ${seal.border} 100%)`,
                        }}
                        aria-label={`Choose ${seal.label} wax seal`}
                      />
                    )
                  })}
                </div>
                <p className="font-hand text-[14px] text-[#8a705b] mt-2">
                  This seal closes your envelope when your recipient opens the gift link.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onPreview}
                className="w-full py-3 rounded-full bg-[#a9636c] hover:bg-[#935159] text-[#fcf9f2] font-hand text-[20px] paper-shadow-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Preview Final Creation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
