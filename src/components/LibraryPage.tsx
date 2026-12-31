import { useMemo, useState } from 'react'
import { ArrowRight, Check, Flower2, Heart, Plus, Search, Sparkles, X } from 'lucide-react'
import { FLOWERS, MOOD_FILTERS } from '../data/flowers'
import type { FlowerDefinition, MoodTag } from '../types'

interface LibraryPageProps {
  initialMood: MoodTag | 'all'
  basketIds: string[]
  onToggleBasket: (flowerId: string) => void
  onAddToStudio: (flowerId: string, colorId: string) => void
  onGoToStudio: () => void
}

export function LibraryPage({
  initialMood,
  basketIds,
  onToggleBasket,
  onAddToStudio,
  onGoToStudio,
}: LibraryPageProps) {
  const [mood, setMood] = useState<MoodTag | 'all'>(initialMood)
  const [search, setSearch] = useState('')
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({})
  const [activePlate, setActivePlate] = useState<FlowerDefinition | null>(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return FLOWERS.filter((f) => {
      const moodOk = mood === 'all' || f.moods.includes(mood)
      if (!moodOk) return false
      if (!q) return true
      return (
        f.name.toLowerCase().includes(q) ||
        f.botanicalName.toLowerCase().includes(q) ||
        f.tagline.toLowerCase().includes(q) ||
        f.meaningFull.toLowerCase().includes(q)
      )
    })
  }, [mood, search])

  const getColor = (flower: FlowerDefinition) => {
    const chosenId = selectedColors[flower.id] ?? flower.defaultColorId
    return flower.colors.find((c) => c.id === chosenId) ?? flower.colors[0]
  }

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-cream-paper py-10 sm:py-14 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Vintage Botanical Journal Header */}
        <div className="relative bg-parchment-journal deckled-edge paper-shadow px-6 py-8 sm:px-10 sm:py-10 mb-10 text-center">
          {/* Small plaid accent strips — strategic subtle gingham in library */}
          <div
            className="washi-tape bg-sage-plaid-mini absolute -top-3 left-6 sm:left-14 w-24 h-6 -rotate-2"
            aria-hidden="true"
          />
          <div
            className="washi-tape bg-sage-plaid-mini absolute -top-3 right-6 sm:right-14 w-24 h-6 rotate-2"
            aria-hidden="true"
          />

          <p className="font-hand text-[16px] tracking-widest uppercase text-[#84664e]">
            botanical specimen archive · vol. iv
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#5c4636] mt-1">
            The Flower Library
          </h1>
          <p className="font-script text-[26px] sm:text-[29px] text-[#7a5a47] mt-1 max-w-2xl mx-auto leading-snug">
            Explore each bloom’s hidden meaning and gather the stems that speak for your heart.
          </p>

          {/* Search & Basket CTA */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#917862] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by flower or feeling..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[#fcf9f2] border border-[#d2c3aa] text-[#5c4636] placeholder:text-[#a28d78] font-sans text-sm focus:outline-none focus:border-[#8fa181]"
              />
            </div>

            <button
              type="button"
              onClick={onGoToStudio}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-[#5d6f52] hover:bg-[#4c5d42] text-[#fcf9f2] font-hand text-[18px] transition-colors cursor-pointer paper-shadow-sm"
            >
              <Flower2 className="w-4 h-4" />
              <span>
                {basketIds.length > 0
                  ? `Arrange ${basketIds.length} picked ${basketIds.length === 1 ? 'stem' : 'stems'}`
                  : 'Open Bouquet Studio'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Emotion Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {MOOD_FILTERS.map((m) => {
              const active = mood === m.id
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMood(m.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-hand text-[17px] transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#5d6f52] text-[#fcf9f2] border-[#4d5f43] paper-shadow-sm'
                      : 'bg-[#fcf9f2]/90 text-[#664e3d] border-[#d3c3aa] hover:bg-[#f2e8d7]'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: active ? '#fcf9f2' : m.dot }}
                  />
                  <span>{m.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Pressed Specimen Plates Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-[#fcf9f2] deckled-edge paper-shadow-sm">
            <p className="font-script text-3xl text-[#7a604b]">
              No blooms matched “{search}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setMood('all')
              }}
              className="mt-3 font-hand text-lg text-[#5d6f52] underline underline-offset-4 cursor-pointer"
            >
              Show all flowers in the journal
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((flower, idx) => {
              const color = getColor(flower)
              const inBasket = basketIds.includes(flower.id)
              const tilt = idx % 3 === 0 ? 'hover:-rotate-[0.6deg]' : idx % 3 === 2 ? 'hover:rotate-[0.6deg]' : 'hover:-translate-y-1'

              return (
                <article
                  key={flower.id}
                  className={`group relative bg-[#fcf9f2] deckled-edge paper-shadow-sm p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${tilt}`}
                >
                  {/* Tiny subtle plaid corner bookmark ribbon */}
                  <div
                    className="absolute top-0 right-5 w-7 h-4 bg-sage-plaid-mini border-x border-b border-[#adb9a2]/80 rounded-b-[2px]"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-center justify-between text-[13px] mb-1">
                      <span className="font-serif italic text-[#8a705b]">{flower.plateNumber}</span>
                      <span className="font-hand text-[14px] text-[#9b8572] mr-8">{flower.priceNote}</span>
                    </div>

                    {/* Pressed flower image plate */}
                    <button
                      type="button"
                      onClick={() => setActivePlate(flower)}
                      className="w-full h-56 my-2 rounded-[3px] bg-gradient-to-b from-[#f7f1e3]/75 to-[#efe5d2]/45 border border-dashed border-[#d9cbb3] flex items-center justify-center p-4 relative overflow-hidden cursor-pointer"
                      aria-label={`Inspect ${flower.name} botanical notes`}
                    >
                      <img
                        src={color.src}
                        alt={`${color.label} ${flower.name}`}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_6px_10px_rgba(92,70,54,0.12)]"
                      />
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2 right-2 bg-[#fcf9f2]/95 border border-[#d6c7b0] px-2.5 py-0.5 rounded-full font-hand text-[13px] text-[#5c4636]">
                        read notes →
                      </span>
                    </button>

                    {/* Titles & Meaning */}
                    <div className="mt-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="font-serif text-[25px] font-semibold text-[#5c4636] leading-tight">
                          {flower.name}
                        </h2>
                        <span className="font-serif italic text-[13px] text-[#9b8572] shrink-0">
                          {flower.botanicalName}
                        </span>
                      </div>

                      <p className="font-hand text-[17px] text-[#a9636c] mt-0.5">
                        ✦ {flower.tagline}
                      </p>

                      <p className="font-sans text-[13.5px] text-[#6d5645] leading-relaxed mt-1.5 line-clamp-2">
                        {flower.meaningFull}
                      </p>
                    </div>

                    {/* Available petal color swatches */}
                    <div className="mt-3.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {flower.colors.map((c) => {
                          const isSelected = c.id === color.id
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() =>
                                setSelectedColors((prev) => ({ ...prev, [flower.id]: c.id }))
                              }
                              title={c.label}
                              className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                                isSelected
                                  ? 'ring-2 ring-[#5c4636] ring-offset-2 ring-offset-[#fcf9f2] scale-105'
                                  : 'border border-[#c7b79e] hover:scale-110'
                              }`}
                              style={{ backgroundColor: c.swatch }}
                              aria-label={`Select ${c.label} color for ${flower.name}`}
                            />
                          )
                        })}
                        <span className="font-hand text-[14px] text-[#84664e] ml-1.5">
                          {color.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-4 pt-3.5 border-t border-[#e5d9c5] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleBasket(flower.id)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full font-hand text-[16px] transition-all cursor-pointer border ${
                        inBasket
                          ? 'bg-[#e3e8dc] text-[#44543a] border-[#9fb092]'
                          : 'bg-[#fcf9f2] hover:bg-[#f2e8d7] text-[#5c4636] border-[#d3c4ac]'
                      }`}
                    >
                      {inBasket ? <Check className="w-4 h-4" /> : <Heart className="w-3.5 h-3.5 text-[#a9636c]" />}
                      <span>{inBasket ? 'In Basket' : 'Pick Stem'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onAddToStudio(flower.id, color.id)}
                      className="inline-flex items-center justify-center gap-1 py-2 px-3.5 rounded-full bg-[#5d6f52] hover:bg-[#4b5c41] text-[#fcf9f2] font-hand text-[16px] transition-colors cursor-pointer"
                      title="Drop directly onto the studio canvas"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Use Now</span>
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>

      {/* ===== Botanical Specimen Detail Modal ===== */}
      {activePlate && (
        <div
          className="fixed inset-0 z-50 bg-[#3e2f24]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setActivePlate(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-parchment-journal deckled-edge paper-shadow-lg p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="washi-tape bg-sage-plaid-mini absolute -top-2.5 left-10 w-24 h-5 -rotate-2"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setActivePlate(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#fcf9f2] border border-[#d6c7b0] flex items-center justify-center text-[#5c4636] hover:bg-[#efe4d0] cursor-pointer"
              aria-label="Close botanical plate"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 bg-[#fcf9f2] border border-dashed border-[#d4c4aa] p-4 rounded-[3px] flex items-center justify-center min-h-[240px]">
                <img
                  src={getColor(activePlate).src}
                  alt={activePlate.name}
                  className="max-h-60 object-contain drop-shadow-[0_8px_14px_rgba(92,70,54,0.14)]"
                />
              </div>

              <div className="sm:col-span-7">
                <p className="font-serif italic text-[14px] text-[#8a705b]">
                  {activePlate.plateNumber} · {activePlate.botanicalName}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#5c4636] mt-0.5">
                  {activePlate.name}
                </h2>
                <p className="font-script text-[26px] text-[#a9636c] mt-0.5 leading-tight">
                  “{activePlate.tagline}”
                </p>

                <p className="font-sans text-[14.5px] text-[#5e4939] leading-relaxed mt-3">
                  {activePlate.meaningFull}
                </p>
                <p className="font-hand text-[17px] text-[#7a604b] mt-2.5 bg-[#fcf9f2]/70 p-3 rounded border border-[#e3d6c0]">
                  {activePlate.emotionStory}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-[13px] text-[#7c6552]">
                  <span>
                    <strong className="font-serif text-[#5c4636]">Season:</strong> {activePlate.season}
                  </span>
                  <span>
                    <strong className="font-serif text-[#5c4636]">Note:</strong> {activePlate.priceNote}
                  </span>
                </div>

                {/* Color swatches inside modal */}
                <div className="mt-4 flex items-center gap-2 flex-wrap">
                  <span className="font-hand text-[15px] text-[#7c6552]">Available shades:</span>
                  {activePlate.colors.map((c) => {
                    const isSel = c.id === getColor(activePlate).id
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() =>
                          setSelectedColors((prev) => ({ ...prev, [activePlate.id]: c.id }))
                        }
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[13px] font-hand cursor-pointer border ${
                          isSel
                            ? 'bg-[#e3e8dc] border-[#7f9372] text-[#44543a]'
                            : 'bg-[#fcf9f2] border-[#d3c4ac] text-[#6d5645]'
                        }`}
                      >
                        <span className="w-3 h-3 rounded-full border border-[#8f7b66]/40" style={{ backgroundColor: c.swatch }} />
                        <span>{c.label}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToStudio(activePlate.id, getColor(activePlate).id)
                      setActivePlate(null)
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#5d6f52] hover:bg-[#4a5a40] text-[#fcf9f2] font-hand text-[18px] cursor-pointer paper-shadow-sm"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Place in Bouquet Studio</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBasket(activePlate.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#fcf9f2] hover:bg-[#f2e8d7] text-[#5c4636] border border-[#d3c4ac] font-hand text-[17px] cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        basketIds.includes(activePlate.id) ? 'fill-[#d89ca2] text-[#a9636c]' : 'text-[#a9636c]'
                      }`}
                    />
                    <span>{basketIds.includes(activePlate.id) ? 'Saved in Basket' : 'Save to Basket'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
