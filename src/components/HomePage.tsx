import { ArrowRight, Flower2, Gift, Heart, MailOpen, PenTool, Sparkles } from 'lucide-react'
import { MOOD_FILTERS } from '../data/flowers'
import type { AppPage, MoodTag } from '../types'
import { WaxSeal } from './WaxSeal'

interface HomePageProps {
  onNavigate: (page: AppPage) => void
  onSelectMood: (mood: MoodTag) => void
  onOpenSampleGift: () => void
  onLoadStarter: (starterId: string) => void
}

export function HomePage({
  onNavigate,
  onSelectMood,
  onOpenSampleGift,
  onLoadStarter,
}: HomePageProps) {
  return (
    <div className="w-full">
      {/* ===== Stage 1 Hero: Signature Sage Gingham Plaid Backdrop around Storefront ===== */}
      <section className="relative bg-sage-plaid border-b border-[#b7c2ad] py-10 sm:py-16 px-4 sm:px-6 overflow-hidden">
        {/* Soft vignette so cream storefront glows naturally in the center */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(252,249,242,0.22)_0%,rgba(92,70,54,0.12)_100%)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-5xl">
          {/* Handmade cream scrapbook card pinned onto the gingham tablecloth */}
          <div className="relative bg-cream-paper deckled-edge paper-shadow-lg px-5 py-8 sm:px-10 sm:py-12">
            {/* Washi tape strips holding the hero card onto the plaid */}
            <div
              className="washi-tape washi-tape-pink absolute -top-3 left-8 sm:left-14 w-24 h-6 -rotate-3"
              aria-hidden="true"
            />
            <div
              className="washi-tape washi-tape-blue absolute -top-3 right-8 sm:right-14 w-24 h-6 rotate-3"
              aria-hidden="true"
            />
            <div
              className="washi-tape washi-tape-sage absolute -bottom-3 left-1/2 -translate-x-1/2 w-28 h-5 -rotate-1"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 text-center lg:text-left order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e3e8dc] border border-[#bdc8b3] mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-[#5d6f52]" />
                  <span className="font-hand text-[15px] text-[#4e6144] tracking-wide">
                    welcome to our illustrated flower shop
                  </span>
                </div>

                <h1 className="font-serif text-5xl sm:text-6xl font-semibold text-[#5c4636] leading-[0.98] tracking-tight">
                  Bloom <span className="italic font-normal text-[#a9636c]">&amp;</span> Tell
                </h1>

                <p className="font-script text-[29px] sm:text-[33px] text-[#7c5c49] mt-2 leading-tight">
                  Arrange a bouquet filled with meaning, then seal it with a note.
                </p>

                <p className="font-sans text-[15px] sm:text-[16px] text-[#6d5645] leading-relaxed mt-4 max-w-lg mx-auto lg:mx-0">
                  Every flower speaks its own quiet language. Hand-pick blooms by emotion,
                  compose your own watercolor arrangement stem by stem, and share a link that
                  gently <span className="font-semibold text-[#5c4636]">blooms open</span> for
                  someone you care about.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('studio')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#5d6f52] hover:bg-[#4e5f44] text-[#fcf9f2] font-hand text-[20px] tracking-wide transition-all paper-shadow-sm cursor-pointer hover:-translate-y-0.5"
                  >
                    <Flower2 className="w-5 h-5" strokeWidth={1.7} />
                    <span>Start Creating a Bouquet</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('library')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#f3ead9] hover:bg-[#eadcc5] text-[#5c4636] border border-[#cdbfa7] font-hand text-[19px] transition-all cursor-pointer"
                  >
                    <Heart className="w-4 h-4 text-[#a9636c]" />
                    <span>Explore Flower Library</span>
                  </button>
                </div>

                {/* Gentle teaser to preview the recipient's blooming link experience */}
                <div className="mt-5 flex items-center justify-center lg:justify-start gap-2">
                  <button
                    type="button"
                    onClick={onOpenSampleGift}
                    className="inline-flex items-center gap-1.5 font-hand text-[16px] text-[#547182] hover:text-[#3d5766] underline underline-offset-4 decoration-[#9cb6c4] cursor-pointer"
                  >
                    <MailOpen className="w-4 h-4" />
                    <span>Curious? Open a sample blooming gift from Sarah</span>
                  </button>
                </div>
              </div>

              {/* Right Illustrated Storefront Column */}
              <div className="lg:col-span-6 relative order-1 lg:order-2 flex items-center justify-center">
                <div className="relative w-full max-w-[460px]">
                  {/* Faint botanical ink ring behind cottage */}
                  <div
                    className="absolute inset-6 rounded-full bg-[#e6ebe0]/60 border border-dashed border-[#b6c2ac]/70 -z-0"
                    aria-hidden="true"
                  />

                  <img
                    src="/images/storefront.png"
                    alt="Bloom & Tell illustrated vintage flower shop cottage with powder-blue striped awning and potted flowers"
                    className="relative z-10 w-full h-auto object-contain drop-shadow-[0_14px_24px_rgba(92,70,54,0.16)]"
                  />

                  {/* Handwritten sticky note corner badge */}
                  <div className="hidden sm:block absolute -left-2 bottom-7 z-20 -rotate-6 bg-[#fcf6e8] border border-[#d6c7b0] px-3 py-1.5 rounded-[2px] paper-shadow-sm">
                    <p className="font-hand text-[15px] text-[#5c4636] leading-tight">
                      10 watercolor stems
                    </p>
                    <p className="font-hand text-[13px] text-[#8f6c58] leading-tight">
                      + custom petal colors!
                    </p>
                  </div>

                  {/* Wax seal stamp bottom right */}
                  <div className="absolute right-2 bottom-4 z-20 rotate-12">
                    <WaxSeal color="dusty-pink" size="md" label="Hand-sealed digital bouquet" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Scrapbook Strip: How Bloom & Tell Works ===== */}
      <section className="bg-cream-paper py-14 sm:py-18 px-4 sm:px-6 border-b border-[#e2d4be]">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-10">
            <p className="font-hand text-[16px] tracking-widest uppercase text-[#8a705b]">
              a tiny three-step ritual
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#5c4636] mt-1">
              From a Feeling to a Blooming Envelope
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                num: '01',
                title: 'Pick by Meaning',
                desc: 'Browse our vintage botanical journal. Gather sunflowers for joy, lavender for peace, or dusty roses for affection.',
                icon: Heart,
                tape: 'washi-tape-sage -rotate-2',
                tint: 'bg-[#f4f7f1]',
                action: () => onNavigate('library'),
                cta: 'Open journal',
              },
              {
                num: '02',
                title: 'Arrange Your Bouquet',
                desc: 'Step onto the cream studio table to freely drag, rotate, resize, and recolor each watercolor stem inside a paper wrap.',
                icon: Flower2,
                tape: 'washi-tape-pink rotate-1',
                tint: 'bg-[#fcf5f5]',
                action: () => onNavigate('studio'),
                cta: 'Enter studio',
              },
              {
                num: '03',
                title: 'Seal & Share a Link',
                desc: 'Write a handwritten card, choose a wax seal, and send a unique link that gradually blooms open when they tap it.',
                icon: Gift,
                tape: 'washi-tape-blue -rotate-1',
                tint: 'bg-[#f3f7fa]',
                action: () => onNavigate('message'),
                cta: 'Write a note',
              },
            ].map((step) => (
              <div
                key={step.num}
                className={`relative ${step.tint} deckled-edge paper-shadow-sm p-6 pt-8 flex flex-col justify-between transition-transform hover:-translate-y-1`}
              >
                <div
                  className={`washi-tape ${step.tape} absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5`}
                  aria-hidden="true"
                />
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-hand text-[19px] text-[#9b8572]">step {step.num}</span>
                    <step.icon className="w-5 h-5 text-[#7a604b]" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#5c4636]">{step.title}</h3>
                  <p className="font-sans text-[14.5px] text-[#6d5645] leading-relaxed mt-2">
                    {step.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={step.action}
                  className="mt-5 self-start inline-flex items-center gap-1.5 font-hand text-[17px] text-[#5d6f52] hover:text-[#44543a] underline underline-offset-4 decoration-[#b7c5ae] cursor-pointer"
                >
                  <span>{step.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Choose a Mood / Ready-Made Inspiration ===== */}
      <section className="bg-parchment-journal py-14 sm:py-16 px-4 sm:px-6 border-b border-[#dfd0b8]">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-8">
            <p className="font-hand text-[16px] text-[#8a705b]">not sure where to begin?</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#5c4636] mt-1">
              What Would You Like to Say Today?
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10">
            {MOOD_FILTERS.filter((m) => m.id !== 'all').map((mood) => (
              <button
                key={mood.id}
                type="button"
                onClick={() => onSelectMood(mood.id as MoodTag)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fcf9f2] hover:bg-[#f2e8d7] border border-[#d6c7b0] paper-shadow-sm transition-all cursor-pointer hover:-translate-y-0.5"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: mood.dot }}
                />
                <span className="font-hand text-[18px] text-[#5c4636]">{mood.label}</span>
              </button>
            ))}
          </div>

          {/* Three cute starter bundle cards to jump straight into Studio */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                id: 'sunshine-friend',
                title: 'Sunshine Friend',
                note: 'Sunflowers, pink roses & daisies',
                tag: 'For birthdays & joy',
                imgs: ['/images/flowers/sunflower_golden.png', '/images/flowers/rose_dusty-pink.png', '/images/flowers/daisy_cream.png'],
              },
              {
                id: 'soft-romance',
                title: 'Soft Romance',
                note: 'Peonies, blush roses & tulips',
                tag: 'For love & anniversaries',
                imgs: ['/images/flowers/peony_blush.png', '/images/flowers/tulip_blush.png', '/images/flowers/rose_ivory.png'],
              },
              {
                id: 'quiet-peace',
                title: 'Quiet Peace',
                note: 'Hydrangea, lavender & chamomile',
                tag: 'For rest & gentle thanks',
                imgs: ['/images/flowers/hydrangea_powder-blue.png', '/images/flowers/lavender_violet.png', '/images/flowers/chamomile_cream.png'],
              },
            ].map((bundle) => (
              <button
                key={bundle.id}
                type="button"
                onClick={() => onLoadStarter(bundle.id)}
                className="group text-left bg-[#fcf9f2] deckled-edge paper-shadow-sm p-4 hover:-translate-y-1 transition-all cursor-pointer"
              >
                <div className="relative h-44 rounded bg-[#f5ecdc]/65 border border-dashed border-[#d7c8b0] flex items-center justify-center gap-1 px-2 py-3 overflow-hidden">
                  {bundle.imgs.map((src, i) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      className={`h-[84%] w-auto object-contain transition-transform duration-300 ${
                        i === 0
                          ? '-rotate-12 -mr-4 group-hover:-rotate-[16deg]'
                          : i === 2
                            ? 'rotate-12 -ml-4 group-hover:rotate-[16deg]'
                            : 'z-10 group-hover:scale-105'
                      }`}
                    />
                  ))}
                </div>
                <div className="pt-3.5 px-1">
                  <span className="font-hand text-[14px] text-[#a9636c]">{bundle.tag}</span>
                  <h3 className="font-serif text-xl font-semibold text-[#5c4636] leading-tight">
                    {bundle.title}
                  </h3>
                  <p className="font-sans text-[13px] text-[#7c6552] mt-0.5">{bundle.note}</p>
                  <span className="mt-2.5 inline-flex items-center gap-1 font-hand text-[16px] text-[#5d6f52]">
                    <PenTool className="w-3.5 h-3.5" />
                    <span>Open &amp; rearrange in studio</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
