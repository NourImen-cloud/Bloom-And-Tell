import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Copy,
  FlipHorizontal,
  Heart,
  Layers,
  Redo2,
  RotateCw,
  Sparkles,
  Trash2,
  Undo2,
  Wand2,
} from 'lucide-react'
import { STARTER_BOUQUETS } from '../data/cards'
import {
  buildMeaningSummary,
  FLOWERS,
  FLOWER_MAP,
  getFlowerVariantSrc,
  RIBBON_OPTIONS,
  WRAP_OPTIONS,
} from '../data/flowers'
import type { PlacedStem, RibbonStyleId, WrapStyleId } from '../types'
import { WrapBackLayer, WrapFrontLayer } from './BouquetDisplay'

interface StudioPageProps {
  stems: PlacedStem[]
  wrapStyle: WrapStyleId
  ribbonStyle: RibbonStyleId
  basketIds: string[]
  onChangeStems: (stems: PlacedStem[]) => void
  onChangeWrap: (wrap: WrapStyleId) => void
  onChangeRibbon: (ribbon: RibbonStyleId) => void
  onNext: () => void
}

type TrayTab = 'flowers' | 'foliage' | 'picked' | 'wrap'

interface InteractionState {
  mode: 'drag' | 'resize' | 'rotate'
  instanceId: string
  startClientX: number
  startClientY: number
  startX: number
  startY: number
  startScale: number
  startRot: number
  centerClientX: number
  centerClientY: number
  startDist: number
  startAngle: number
}

export function StudioPage({
  stems,
  wrapStyle,
  ribbonStyle,
  basketIds,
  onChangeStems,
  onChangeWrap,
  onChangeRibbon,
  onNext,
}: StudioPageProps) {
  const [trayTab, setTrayTab] = useState<TrayTab>(basketIds.length > 0 ? 'picked' : 'flowers')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [history, setHistory] = useState<PlacedStem[][]>([])
  const [future, setFuture] = useState<PlacedStem[][]>([])
  const [canvasScaleFactor, setCanvasScaleFactor] = useState(1)
  const [isDragOver, setIsDragOver] = useState(false)

  const canvasRef = useRef<HTMLDivElement | null>(null)
  const interactionRef = useRef<InteractionState | null>(null)
  const stemsRef = useRef<PlacedStem[]>(stems)
  stemsRef.current = stems

  const selectedStem = stems.find((s) => s.instanceId === selectedId) ?? null
  const selectedFlower = selectedStem ? FLOWER_MAP[selectedStem.flowerId] : null

  const pushHistory = useCallback((snapshot: PlacedStem[]) => {
    setHistory((prev) => [...prev.slice(-24), snapshot])
    setFuture([])
  }, [])

  const updateStemsWithUndo = useCallback(
    (next: PlacedStem[]) => {
      pushHistory(stemsRef.current)
      onChangeStems(next)
    },
    [onChangeStems, pushHistory]
  )

  const undo = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) return prev
      const last = prev[prev.length - 1]
      setFuture((f) => [stemsRef.current, ...f.slice(0, 24)])
      onChangeStems(last)
      return prev.slice(0, -1)
    })
  }, [onChangeStems])

  const redo = useCallback(() => {
    setFuture((prev) => {
      if (prev.length === 0) return prev
      const next = prev[0]
      setHistory((h) => [...h.slice(-24), stemsRef.current])
      onChangeStems(next)
      return prev.slice(1)
    })
  }, [onChangeStems])

  // Track responsive canvas width so stem proportions stay uniform
  useEffect(() => {
    const el = canvasRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      setCanvasScaleFactor(el.clientWidth / 540)
    })
    ro.observe(el)
    setCanvasScaleFactor(el.clientWidth / 540)
    return () => ro.disconnect()
  }, [])

  // Add a flower onto the canvas gently scattered near bouquet center
  const addStem = useCallback(
    (flowerId: string, colorId?: string, dropX?: number, dropY?: number) => {
      const def = FLOWER_MAP[flowerId]
      if (!def) return
      const maxZ = stemsRef.current.reduce((m, s) => Math.max(m, s.zIndex), 0)
      const jitterX = dropX ?? 50 + (Math.random() - 0.5) * 26
      const jitterY = dropY ?? (def.category === 'foliage' ? 37 + (Math.random() - 0.5) * 14 : 42 + (Math.random() - 0.5) * 18)
      const rot = Math.round((Math.random() - 0.5) * 34)
      const newStem: PlacedStem = {
        instanceId: `s-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        flowerId,
        colorId: colorId ?? def.defaultColorId,
        x: Math.max(12, Math.min(88, jitterX)),
        y: Math.max(12, Math.min(82, jitterY)),
        scale: def.category === 'foliage' ? 1.02 : 0.96 + Math.random() * 0.14,
        rotation: rot,
        flipX: false,
        // Place foliage naturally slightly behind focal blooms
        zIndex: def.category === 'foliage' ? Math.max(1, maxZ - 1) : maxZ + 1,
      }
      updateStemsWithUndo([...stemsRef.current, newStem])
      setSelectedId(newStem.instanceId)
    },
    [updateStemsWithUndo]
  )

  // Global pointer move/up handlers for silky dragging, rotating, and resizing
  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const inter = interactionRef.current
      const canvas = canvasRef.current
      if (!inter || !canvas) return

      const rect = canvas.getBoundingClientRect()
      if (inter.mode === 'drag') {
        const dxPct = ((e.clientX - inter.startClientX) / rect.width) * 100
        const dyPct = ((e.clientY - inter.startClientY) / rect.height) * 100
        const nextX = Math.max(6, Math.min(94, inter.startX + dxPct))
        const nextY = Math.max(8, Math.min(90, inter.startY + dyPct))
        onChangeStems(
          stemsRef.current.map((s) =>
            s.instanceId === inter.instanceId ? { ...s, x: nextX, y: nextY } : s
          )
        )
      } else if (inter.mode === 'resize') {
        const curDist = Math.hypot(
          e.clientX - inter.centerClientX,
          e.clientY - inter.centerClientY
        )
        const ratio = inter.startDist > 10 ? curDist / inter.startDist : 1
        const nextScale = Math.max(0.45, Math.min(2.1, inter.startScale * ratio))
        onChangeStems(
          stemsRef.current.map((s) =>
            s.instanceId === inter.instanceId ? { ...s, scale: nextScale } : s
          )
        )
      } else if (inter.mode === 'rotate') {
        const angle =
          (Math.atan2(e.clientY - inter.centerClientY, e.clientX - inter.centerClientX) * 180) /
          Math.PI
        let nextRot = Math.round(inter.startRot + (angle - inter.startAngle))
        // gentle magnetic snap to 0 degrees
        if (Math.abs(nextRot) < 4) nextRot = 0
        onChangeStems(
          stemsRef.current.map((s) =>
            s.instanceId === inter.instanceId ? { ...s, rotation: nextRot } : s
          )
        )
      }
    }

    const handleUp = () => {
      if (interactionRef.current) {
        interactionRef.current = null
      }
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handleUp)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleUp)
    }
  }, [onChangeStems])

  // Helpful keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault()
        if (e.shiftKey) redo()
        else undo()
        return
      }
      if (!selectedId) return

      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault()
        updateStemsWithUndo(stemsRef.current.filter((s) => s.instanceId !== selectedId))
        setSelectedId(null)
      } else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault()
        const step = e.shiftKey ? 2.5 : 0.8
        onChangeStems(
          stemsRef.current.map((s) => {
            if (s.instanceId !== selectedId) return s
            return {
              ...s,
              x:
                e.key === 'ArrowLeft'
                  ? Math.max(6, s.x - step)
                  : e.key === 'ArrowRight'
                    ? Math.min(94, s.x + step)
                    : s.x,
              y:
                e.key === 'ArrowUp'
                  ? Math.max(8, s.y - step)
                  : e.key === 'ArrowDown'
                    ? Math.min(90, s.y + step)
                    : s.y,
            }
          })
        )
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onChangeStems, redo, selectedId, undo, updateStemsWithUndo])

  const startInteraction = (
    e: React.PointerEvent,
    stem: PlacedStem,
    mode: 'drag' | 'resize' | 'rotate'
  ) => {
    e.stopPropagation()
    e.preventDefault()
    setSelectedId(stem.instanceId)
    pushHistory(stemsRef.current)

    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const centerClientX = rect.left + (stem.x / 100) * rect.width
    const centerClientY = rect.top + (stem.y / 100) * rect.height
    const startDist = Math.hypot(e.clientX - centerClientX, e.clientY - centerClientY)
    const startAngle =
      (Math.atan2(e.clientY - centerClientY, e.clientX - centerClientX) * 180) / Math.PI

    interactionRef.current = {
      mode,
      instanceId: stem.instanceId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startX: stem.x,
      startY: stem.y,
      startScale: stem.scale,
      startRot: stem.rotation,
      centerClientX,
      centerClientY,
      startDist,
      startAngle,
    }
  }

  const updateSelected = (patch: Partial<PlacedStem>) => {
    if (!selectedId) return
    updateStemsWithUndo(stems.map((s) => (s.instanceId === selectedId ? { ...s, ...patch } : s)))
  }

  const duplicateSelected = () => {
    if (!selectedStem) return
    const maxZ = stems.reduce((m, s) => Math.max(m, s.zIndex), 0)
    const copy: PlacedStem = {
      ...selectedStem,
      instanceId: `s-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      x: Math.min(90, selectedStem.x + 5),
      y: Math.min(86, selectedStem.y + 3),
      zIndex: maxZ + 1,
    }
    updateStemsWithUndo([...stems, copy])
    setSelectedId(copy.instanceId)
  }

  const moveLayer = (dir: 'up' | 'down') => {
    if (!selectedStem) return
    const sorted = [...stems].sort((a, b) => a.zIndex - b.zIndex)
    const idx = sorted.findIndex((s) => s.instanceId === selectedStem.instanceId)
    if (idx === -1) return
    const swapIdx = dir === 'up' ? Math.min(sorted.length - 1, idx + 1) : Math.max(0, idx - 1)
    if (swapIdx === idx) return
    const copy = [...sorted]
    const [item] = copy.splice(idx, 1)
    copy.splice(swapIdx, 0, item)
    updateStemsWithUndo(copy.map((s, i) => ({ ...s, zIndex: i + 1 })))
  }

  const loadStarter = (starterId: string) => {
    const preset = STARTER_BOUQUETS.find((p) => p.id === starterId)
    if (!preset) return
    pushHistory(stems)
    onChangeWrap(preset.wrapStyle)
    onChangeRibbon(preset.ribbonStyle)
    onChangeStems(
      preset.stems.map((s, idx) => ({
        ...s,
        instanceId: `preset-${Date.now()}-${idx}`,
      }))
    )
    setSelectedId(null)
  }

  const arrangeFromBasket = () => {
    if (basketIds.length === 0) return
    const unique = basketIds.filter((id) => FLOWER_MAP[id])
    const generated: PlacedStem[] = unique.map((id, i) => {
      const def = FLOWER_MAP[id]
      const count = unique.length
      const spread = count === 1 ? 0 : (i / (count - 1) - 0.5) * 44
      return {
        instanceId: `basket-${Date.now()}-${i}`,
        flowerId: id,
        colorId: def.defaultColorId,
        x: 50 + spread * 0.85,
        y: def.category === 'foliage' ? 37 : 40 + Math.abs(spread) * 0.2,
        scale: def.category === 'foliage' ? 1.05 : 0.98,
        rotation: Math.round(spread * 0.7),
        flipX: i % 2 === 1,
        zIndex: def.category === 'foliage' ? i + 1 : i + 10,
      }
    })
    // Normalize zIndex
    const sorted = generated.sort((a, b) => a.zIndex - b.zIndex).map((s, idx) => ({ ...s, zIndex: idx + 1 }))
    updateStemsWithUndo(sorted)
    setSelectedId(null)
  }

  const trayFlowers =
    trayTab === 'picked'
      ? FLOWERS.filter((f) => basketIds.includes(f.id))
      : trayTab === 'foliage'
        ? FLOWERS.filter((f) => f.category === 'foliage')
        : FLOWERS.filter((f) => f.category === 'bloom')

  const meaning = buildMeaningSummary(stems.map((s) => s.flowerId))
  const orderedStems = [...stems].sort((a, b) => a.zIndex - b.zIndex)

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-sage-plaid/45 relative py-5 sm:py-7 px-3 sm:px-6">
      {/* Subtle cream mat softening the studio background so flowers pop cleanly */}
      <div className="pointer-events-none fixed inset-0 bg-[#f8f3e8]/72 -z-10" aria-hidden="true" />

      <div className="mx-auto max-w-6xl">
        {/* Compact Studio Header Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div>
            <p className="font-hand text-[15px] text-[#84664e] tracking-wide">
              stage 3 · bouquet studio
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#5c4636] leading-tight">
              Compose Your Arrangement
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={undo}
              disabled={history.length === 0}
              className="p-2 rounded-full bg-[#fcf9f2] border border-[#d4c4aa] text-[#5c4636] hover:bg-[#efe4d0] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              title="Undo (Ctrl+Z)"
              aria-label="Undo"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={redo}
              disabled={future.length === 0}
              className="p-2 rounded-full bg-[#fcf9f2] border border-[#d4c4aa] text-[#5c4636] hover:bg-[#efe4d0] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              title="Redo"
              aria-label="Redo"
            >
              <Redo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (stems.length === 0) return
                updateStemsWithUndo([])
                setSelectedId(null)
              }}
              disabled={stems.length === 0}
              className="px-3.5 py-1.5 rounded-full bg-[#fcf9f2] border border-[#d4c4aa] text-[#7c5d49] hover:bg-[#f2e8d7] font-hand text-[16px] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Clear Canvas
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={stems.length === 0}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#a9636c] hover:bg-[#935159] text-[#fcf9f2] font-hand text-[18px] paper-shadow-sm transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              <span>Write Your Message</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* ===== LEFT: Flower & Wrap Tray ===== */}
          <aside className="lg:col-span-4 bg-cream-paper deckled-edge paper-shadow p-4 order-2 lg:order-1">
            {/* Tray Tabs */}
            <div className="grid grid-cols-4 gap-1 p-1 bg-[#efe5d2]/75 rounded-xl border border-[#dfd0b8] mb-3.5">
              {(
                [
                  { id: 'flowers', label: 'Blooms' },
                  { id: 'foliage', label: 'Greens' },
                  { id: 'picked', label: `Picked${basketIds.length ? ` (${basketIds.length})` : ''}` },
                  { id: 'wrap', label: 'Wrap' },
                ] as { id: TrayTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTrayTab(tab.id)}
                  className={`py-1.5 px-1 rounded-lg font-hand text-[15px] transition-all cursor-pointer truncate ${
                    trayTab === tab.id
                      ? 'bg-[#fcf9f2] text-[#45553b] shadow-sm border border-[#d2c3aa]'
                      : 'text-[#7c6552] hover:text-[#5c4636]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {trayTab === 'wrap' ? (
              <div className="space-y-5">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#5c4636] mb-2">
                    Bouquet Wrapping
                  </h2>
                  <div className="grid grid-cols-1 gap-2">
                    {WRAP_OPTIONS.map((w) => {
                      const active = wrapStyle === w.id
                      return (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => onChangeWrap(w.id)}
                          className={`text-left px-3.5 py-2.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
                            active
                              ? 'bg-[#e3e8dc] border-[#7f9372] text-[#3d4d34]'
                              : 'bg-[#fcf9f2] border-[#dfd0b8] text-[#5c4636] hover:bg-[#f4ecdd]'
                          }`}
                        >
                          <div>
                            <p className="font-hand text-[17px] leading-tight">{w.label}</p>
                            <p className="font-sans text-[12px] text-[#7c6552]">{w.note}</p>
                          </div>
                          {active && <span className="font-hand text-[15px] text-[#5d6f52]">✓</span>}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#5c4636] mb-2">
                    Tie &amp; Ribbon
                  </h2>
                  <div className="grid grid-cols-2 gap-2">
                    {RIBBON_OPTIONS.map((r) => {
                      const active = ribbonStyle === r.id
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => onChangeRibbon(r.id)}
                          className={`px-3 py-2 rounded-lg border text-left transition-all cursor-pointer flex items-center gap-2 ${
                            active
                              ? 'bg-[#e3e8dc] border-[#7f9372] text-[#3d4d34]'
                              : 'bg-[#fcf9f2] border-[#dfd0b8] text-[#5c4636] hover:bg-[#f4ecdd]'
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-[#8f7b66]/50 shrink-0"
                            style={{ backgroundColor: r.swatch }}
                          />
                          <span className="font-hand text-[15px] leading-tight">{r.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <p className="font-hand text-[14px] text-[#84664e] mb-2.5">
                  Click or drag any stem onto the cream paper ↓
                </p>

                {trayTab === 'picked' && basketIds.length === 0 ? (
                  <div className="py-8 px-3 text-center border border-dashed border-[#d4c4aa] rounded-lg bg-[#fcf9f2]/70">
                    <Heart className="w-6 h-6 text-[#d89ca2] mx-auto mb-2" />
                    <p className="font-hand text-[17px] text-[#6d5645]">
                      Your basket is empty so far.
                    </p>
                    <p className="font-sans text-[12.5px] text-[#8a705b] mt-1">
                      Save favorites in the Flower Library or pick from the Blooms tab!
                    </p>
                  </div>
                ) : (
                  <>
                    {trayTab === 'picked' && basketIds.length > 0 && (
                      <button
                        type="button"
                        onClick={arrangeFromBasket}
                        className="w-full mb-3 py-2 rounded-full bg-[#e3e8dc] hover:bg-[#d6e0cd] border border-[#a5b699] text-[#45553b] font-hand text-[16px] flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Wand2 className="w-4 h-4" />
                        <span>Auto-arrange my picked stems</span>
                      </button>
                    )}

                    <div className="grid grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
                      {trayFlowers.map((flower) => (
                        <div
                          key={flower.id}
                          draggable
                          onDragStart={(e) => {
                            e.dataTransfer.setData('text/plain', flower.id)
                          }}
                          onClick={() => addStem(flower.id)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') addStem(flower.id)
                          }}
                          className="group bg-[#fcf9f2] hover:bg-[#f4ece0] border border-[#dfd0b8] rounded-lg p-2.5 text-center transition-all cursor-grab active:cursor-grabbing hover:-translate-y-0.5 select-none"
                        >
                          <div className="h-20 flex items-center justify-center mb-1.5">
                            <img
                              src={flower.colors[0].src}
                              alt={flower.name}
                              draggable={false}
                              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <p className="font-serif font-semibold text-[15px] text-[#5c4636] leading-tight">
                            {flower.name}
                          </p>
                          <p className="font-hand text-[13px] text-[#8d715a] leading-tight mt-0.5">
                            {flower.tagline}
                          </p>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* Starter inspirations at bottom of tray */}
                <div className="mt-4 pt-3.5 border-t border-[#e4d7c2]">
                  <p className="font-hand text-[14px] text-[#84664e] mb-2 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#a9636c]" />
                    <span>Need a head start? Try a starter bundle:</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {STARTER_BOUQUETS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => loadStarter(p.id)}
                        className="px-2.5 py-1 rounded-full bg-[#f5ecdc] hover:bg-[#e9dcc4] border border-[#d6c7b0] font-hand text-[14px] text-[#5c4636] cursor-pointer"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </aside>

          {/* ===== CENTER/RIGHT: Cream Paper Interactive Canvas ===== */}
          <div className="lg:col-span-8 order-1 lg:order-2 flex flex-col gap-3">
            {/* Contextual Selected-Stem Floating Toolbar */}
            <div className="min-h-[50px] bg-[#fcf9f2] deckled-edge paper-shadow-sm px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
              {selectedStem && selectedFlower ? (
                <>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-serif font-semibold text-[16px] text-[#5c4636] mr-1">
                      {selectedFlower.name}
                    </span>
                    {/* Petal color swatches */}
                    <div className="flex items-center gap-1.5 pr-2 border-r border-[#e0d2bc]">
                      {selectedFlower.colors.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => updateSelected({ colorId: c.id })}
                          title={c.label}
                          className={`w-5 h-5 rounded-full cursor-pointer transition-transform ${
                            selectedStem.colorId === c.id
                              ? 'ring-2 ring-[#5c4636] ring-offset-1 ring-offset-[#fcf9f2] scale-110'
                              : 'border border-[#c5b59d] hover:scale-110'
                          }`}
                          style={{ backgroundColor: c.swatch }}
                          aria-label={`Recolor to ${c.label}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Transform quick buttons */}
                  <div className="flex items-center gap-1 flex-wrap">
                    <button
                      type="button"
                      onClick={() => updateSelected({ flipX: !selectedStem.flipX })}
                      className="p-1.5 rounded-md hover:bg-[#efe4d0] text-[#5c4636] cursor-pointer"
                      title="Flip horizontally"
                      aria-label="Flip horizontally"
                    >
                      <FlipHorizontal className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveLayer('up')}
                      className="p-1.5 rounded-md hover:bg-[#efe4d0] text-[#5c4636] cursor-pointer"
                      title="Bring forward"
                      aria-label="Bring forward"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveLayer('down')}
                      className="p-1.5 rounded-md hover:bg-[#efe4d0] text-[#5c4636] cursor-pointer"
                      title="Send backward"
                      aria-label="Send backward"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={duplicateSelected}
                      className="p-1.5 rounded-md hover:bg-[#efe4d0] text-[#5c4636] cursor-pointer"
                      title="Duplicate stem"
                      aria-label="Duplicate stem"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateStemsWithUndo(stems.filter((s) => s.instanceId !== selectedId))
                        setSelectedId(null)
                      }}
                      className="p-1.5 rounded-md hover:bg-[#f4dfe1] text-[#a9636c] cursor-pointer ml-1"
                      title="Remove stem (Delete)"
                      aria-label="Remove stem"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between w-full gap-2 text-[#84664e] flex-wrap">
                  <span className="font-hand text-[16px] flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-[#8fa181]" />
                    Tap a flower to move, resize, rotate, or change its shade.
                  </span>
                  <span className="font-hand text-[14px] text-[#9d8773]">
                    {stems.length} {stems.length === 1 ? 'stem' : 'stems'} on paper
                  </span>
                </div>
              )}
            </div>

            {/* Mostly Cream Dotted Watercolor Canvas with Subtle Plaid Tape Corners */}
            <div className="relative p-2 sm:p-3 bg-sage-plaid-mini rounded-[6px] paper-shadow">
              <div
                ref={canvasRef}
                onPointerDown={() => setSelectedId(null)}
                onDragOver={(e) => {
                  e.preventDefault()
                  setIsDragOver(true)
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault()
                  setIsDragOver(false)
                  const flowerId = e.dataTransfer.getData('text/plain')
                  const rect = canvasRef.current?.getBoundingClientRect()
                  if (!flowerId || !rect) return
                  const xPct = ((e.clientX - rect.left) / rect.width) * 100
                  const yPct = ((e.clientY - rect.top) / rect.height) * 100
                  addStem(flowerId, undefined, xPct, yPct)
                }}
                className={`relative w-full max-w-[580px] mx-auto aspect-[4/4.25] canvas-mat deckled-edge overflow-hidden touch-none transition-shadow ${
                  isDragOver ? 'ring-2 ring-[#8fa181]' : ''
                }`}
              >
                {/* Tiny decorative corner tape */}
                <div
                  className="pointer-events-none washi-tape washi-tape-pink absolute top-2 left-2 w-12 h-3.5 -rotate-45 opacity-60"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none washi-tape washi-tape-blue absolute top-2 right-2 w-12 h-3.5 rotate-45 opacity-60"
                  aria-hidden="true"
                />

                {/* Back wrap layer */}
                <WrapBackLayer wrapStyle={wrapStyle} />

                {/* Empty canvas gentle prompt */}
                {stems.length === 0 && (
                  <div className="pointer-events-none absolute inset-x-0 top-[24%] text-center px-6 z-20">
                    <p className="font-script text-3xl sm:text-4xl text-[#8d735e]">
                      Your cream canvas awaits…
                    </p>
                    <p className="font-hand text-[16px] text-[#a08975] mt-1">
                      Click any flower from the tray or pick a starter bundle.
                    </p>
                  </div>
                )}

                {/* Draggable / Rotatable / Resizable Stems */}
                {orderedStems.map((stem) => {
                  const flower = FLOWER_MAP[stem.flowerId]
                  if (!flower) return null
                  const isSelected = stem.instanceId === selectedId
                  const widthPx = flower.baseWidth * canvasScaleFactor
                  const src = getFlowerVariantSrc(stem.flowerId, stem.colorId)

                  return (
                    <div
                      key={stem.instanceId}
                      style={{
                        left: `${stem.x}%`,
                        top: `${stem.y}%`,
                        width: `${widthPx}px`,
                        zIndex: isSelected ? 200 : 10 + stem.zIndex,
                        transform: `translate(-50%, -50%) scale(${stem.scale}) rotate(${stem.rotation}deg)`,
                      }}
                      onPointerDown={(e) => startInteraction(e, stem, 'drag')}
                      className={`absolute origin-center select-none cursor-grab active:cursor-grabbing ${
                        isSelected ? 'ring-1 ring-dashed ring-[#5c4636]/80 rounded-sm' : ''
                      }`}
                    >
                      <img
                        src={src}
                        alt={flower.name}
                        draggable={false}
                        style={{ transform: `scaleX(${stem.flipX ? -1 : 1})` }}
                        className="w-full h-auto block pointer-events-none drop-shadow-[0_4px_7px_rgba(92,70,54,0.14)]"
                      />

                      {isSelected && (
                        <>
                          {/* Top Rotate Handle */}
                          <div
                            onPointerDown={(e) => startInteraction(e, stem, 'rotate')}
                            style={{ transform: `translateX(-50%) scale(${1 / stem.scale})` }}
                            className="absolute -top-9 left-1/2 w-7 h-7 rounded-full bg-[#fcf9f2] border border-[#5c4636] shadow-sm flex items-center justify-center text-[#5c4636] cursor-alias hover:bg-[#e3e8dc]"
                            title="Drag to rotate"
                          >
                            <RotateCw className="w-3.5 h-3.5" />
                          </div>

                          {/* Bottom-Right Resize Handle */}
                          <div
                            onPointerDown={(e) => startInteraction(e, stem, 'resize')}
                            style={{ transform: `scale(${1 / stem.scale})` }}
                            className="absolute -bottom-3 -right-3 w-6 h-6 rounded-full bg-[#a9636c] border-2 border-[#fcf9f2] shadow cursor-nwse-resize"
                            title="Drag to resize"
                          />
                        </>
                      )}
                    </div>
                  )
                })}

                {/* Front Wrap Pocket & Ribbon Bow (non-blocking pointer events!) */}
                <WrapFrontLayer wrapStyle={wrapStyle} ribbonStyle={ribbonStyle} />
              </div>
            </div>

            {/* Live Handwritten Meaning Ticker under Canvas */}
            <div className="bg-[#fcf9f2] deckled-edge paper-shadow-sm px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="font-hand text-[13px] uppercase tracking-wider text-[#927a64] block">
                  your bouquet currently says
                </span>
                <p className="font-script text-[24px] text-[#5c4636] leading-snug">
                  {meaning.poeticLine}
                </p>
              </div>
              {stems.length > 0 && (
                <button
                  type="button"
                  onClick={onNext}
                  className="shrink-0 font-hand text-[17px] text-[#5d6f52] hover:text-[#3d4d34] underline underline-offset-4 cursor-pointer"
                >
                  Next: write note →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
