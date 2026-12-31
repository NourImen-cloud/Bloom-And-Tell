import { useCallback, useEffect, useState } from 'react'
import { Flower2 } from 'lucide-react'
import { GiftRecipientPage } from './components/GiftRecipientPage'
import { Header } from './components/Header'
import { HomePage } from './components/HomePage'
import { LibraryPage } from './components/LibraryPage'
import { MessagePage } from './components/MessagePage'
import { PreviewPage } from './components/PreviewPage'
import { SharePage } from './components/SharePage'
import { StudioPage } from './components/StudioPage'
import { SAMPLE_GIFT_PAYLOAD, STARTER_BOUQUETS } from './data/cards'
import { FLOWER_MAP } from './data/flowers'
import type {
  AppPage,
  BouquetDraft,
  GiftMessage,
  MoodTag,
  PlacedStem,
  RibbonStyleId,
  WrapStyleId,
} from './types'
import { decodeGiftFromHash, type SharedGiftData } from './utils/shareLink'

const STORAGE_KEY = 'bloom_and_tell_draft_v1'

const DEFAULT_MESSAGE: GiftMessage = {
  recipientName: '',
  senderName: '',
  isAnonymous: false,
  occasion: 'Just Because',
  body: 'Just a little reminder that you make the world more beautiful. I hope these flowers make you smile.',
  cardDesign: 'cream-linen',
  font: 'caveat',
  waxSeal: 'dusty-pink',
  createdAt: new Date().toISOString().slice(0, 10),
}

function createInitialDraft(): BouquetDraft {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<BouquetDraft>
      if (Array.isArray(parsed.stems) && parsed.message) {
        return {
          stems: parsed.stems,
          wrapStyle: parsed.wrapStyle ?? 'kraft',
          ribbonStyle: parsed.ribbonStyle ?? 'pink-bow',
          basketIds: Array.isArray(parsed.basketIds) ? parsed.basketIds : [],
          message: { ...DEFAULT_MESSAGE, ...parsed.message },
        }
      }
    }
  } catch {
    /* ignore storage errors */
  }

  // Start visitors with our charming "Sunshine Friend" starter bouquet so the studio feels alive right away!
  const starter = STARTER_BOUQUETS[0]
  return {
    stems: starter.stems.map((s, idx) => ({ ...s, instanceId: `init-${idx}` })),
    wrapStyle: starter.wrapStyle,
    ribbonStyle: starter.ribbonStyle,
    basketIds: ['sunflower', 'rose', 'daisy'],
    message: { ...DEFAULT_MESSAGE },
  }
}

export function App() {
  const [page, setPage] = useState<AppPage>('home')
  const [draft, setDraft] = useState<BouquetDraft>(() => createInitialDraft())
  const [libraryMood, setLibraryMood] = useState<MoodTag | 'all'>('all')
  const [activeGift, setActiveGift] = useState<SharedGiftData | null>(null)

  // Save draft continuously to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
    } catch {
      /* ignore quota */
    }
  }, [draft])

  // Parse hash route so shared gift links work directly (#/gift/<token>)
  const syncFromHash = useCallback(() => {
    const hash = window.location.hash
    if (hash.startsWith('#/gift/')) {
      const token = hash.slice('#/gift/'.length)
      const decoded = decodeGiftFromHash(token)
      if (decoded) {
        setActiveGift(decoded)
        setPage('gift')
        return
      }
    }
    const clean = hash.replace(/^#\/?/, '')
    if (clean === 'library' || clean === 'studio' || clean === 'message' || clean === 'preview' || clean === 'share') {
      setPage(clean)
    } else if (!clean || clean === 'home') {
      setPage('home')
    }
  }, [])

  useEffect(() => {
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [syncFromHash])

  const navigate = (next: AppPage) => {
    setPage(next)
    if (next === 'home') {
      window.location.hash = ''
    } else if (next !== 'gift') {
      window.location.hash = `#/${next}`
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleBasket = (flowerId: string) => {
    setDraft((prev) => ({
      ...prev,
      basketIds: prev.basketIds.includes(flowerId)
        ? prev.basketIds.filter((id) => id !== flowerId)
        : [...prev.basketIds, flowerId],
    }))
  }

  const addFlowerToStudio = (flowerId: string, colorId: string) => {
    const def = FLOWER_MAP[flowerId]
    if (!def) return
    setDraft((prev) => {
      const maxZ = prev.stems.reduce((m, s) => Math.max(m, s.zIndex), 0)
      const newStem: PlacedStem = {
        instanceId: `lib-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        flowerId,
        colorId,
        x: 50 + (Math.random() - 0.5) * 22,
        y: def.category === 'foliage' ? 37 : 41 + (Math.random() - 0.5) * 14,
        scale: 1.0,
        rotation: Math.round((Math.random() - 0.5) * 28),
        flipX: false,
        zIndex: maxZ + 1,
      }
      return {
        ...prev,
        basketIds: prev.basketIds.includes(flowerId)
          ? prev.basketIds
          : [...prev.basketIds, flowerId],
        stems: [...prev.stems, newStem],
      }
    })
    navigate('studio')
  }

  const loadStarter = (starterId: string) => {
    const preset = STARTER_BOUQUETS.find((p) => p.id === starterId)
    if (!preset) return
    setDraft((prev) => ({
      ...prev,
      wrapStyle: preset.wrapStyle,
      ribbonStyle: preset.ribbonStyle,
      stems: preset.stems.map((s, idx) => ({ ...s, instanceId: `st-${Date.now()}-${idx}` })),
    }))
    navigate('studio')
  }

  const openSampleGift = () => {
    setActiveGift(SAMPLE_GIFT_PAYLOAD)
    setPage('gift')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openGiftToken = (token: string) => {
    const decoded = decodeGiftFromHash(token)
    if (decoded) {
      setActiveGift(decoded)
      window.location.hash = `#/gift/${token}`
      setPage('gift')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const startFreshBouquet = () => {
    setDraft({
      stems: [],
      wrapStyle: 'kraft',
      ribbonStyle: 'pink-bow',
      basketIds: [],
      message: { ...DEFAULT_MESSAGE, createdAt: new Date().toISOString().slice(0, 10) },
    })
    navigate('library')
  }

  // Recipient gift route has its own serene full-bleed gingham presentation (no shop chrome!)
  if (page === 'gift' && activeGift) {
    return (
      <GiftRecipientPage
        gift={activeGift}
        onCreateOwn={() => {
          setActiveGift(null)
          navigate('home')
        }}
      />
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f3e8] text-[#5c4636]">
      <Header
        activePage={page}
        onNavigate={navigate}
        stemCount={draft.stems.length}
        basketCount={draft.basketIds.length}
      />

      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectMood={(m) => {
              setLibraryMood(m)
              navigate('library')
            }}
            onOpenSampleGift={openSampleGift}
            onLoadStarter={loadStarter}
          />
        )}

        {page === 'library' && (
          <LibraryPage
            initialMood={libraryMood}
            basketIds={draft.basketIds}
            onToggleBasket={toggleBasket}
            onAddToStudio={addFlowerToStudio}
            onGoToStudio={() => navigate('studio')}
          />
        )}

        {page === 'studio' && (
          <StudioPage
            stems={draft.stems}
            wrapStyle={draft.wrapStyle}
            ribbonStyle={draft.ribbonStyle}
            basketIds={draft.basketIds}
            onChangeStems={(stems: PlacedStem[]) => setDraft((prev) => ({ ...prev, stems }))}
            onChangeWrap={(wrapStyle: WrapStyleId) => setDraft((prev) => ({ ...prev, wrapStyle }))}
            onChangeRibbon={(ribbonStyle: RibbonStyleId) =>
              setDraft((prev) => ({ ...prev, ribbonStyle }))
            }
            onNext={() => navigate('message')}
          />
        )}

        {page === 'message' && (
          <MessagePage
            stems={draft.stems}
            wrapStyle={draft.wrapStyle}
            ribbonStyle={draft.ribbonStyle}
            message={draft.message}
            onChangeMessage={(message: GiftMessage) => setDraft((prev) => ({ ...prev, message }))}
            onBack={() => navigate('studio')}
            onPreview={() => navigate('preview')}
          />
        )}

        {page === 'preview' && (
          <PreviewPage
            stems={draft.stems}
            wrapStyle={draft.wrapStyle}
            ribbonStyle={draft.ribbonStyle}
            message={draft.message}
            onEditBouquet={() => navigate('studio')}
            onEditMessage={() => navigate('message')}
            onCreateShareLink={() => navigate('share')}
          />
        )}

        {page === 'share' && (
          <SharePage
            stems={draft.stems}
            wrapStyle={draft.wrapStyle}
            ribbonStyle={draft.ribbonStyle}
            message={draft.message}
            onOpenGiftLink={openGiftToken}
            onEditAgain={() => navigate('message')}
            onStartNew={startFreshBouquet}
          />
        )}
      </main>

      {/* Quiet, nostalgic footer */}
      <footer className="bg-[#fcf9f2] border-t border-[#d9ccb8]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <Flower2 className="w-4 h-4 text-[#8fa181]" />
            <span className="font-serif text-lg font-semibold text-[#5c4636]">
              Bloom <span className="italic font-normal text-[#a9636c]">&amp;</span> Tell
            </span>
            <span className="font-hand text-[15px] text-[#8d745d] ml-1">
              · botanical meanings &amp; digital gifting
            </span>
          </div>

          <p className="font-hand text-[15px] text-[#8d745d]">
            hand-arranged in sage, cream, dusty pink &amp; powder blue
          </p>
        </div>
        <div className="h-2.5 w-full bg-sage-plaid-mini border-t border-[#b9c4b0]/70" />
      </footer>
    </div>
  )
}

export default App
