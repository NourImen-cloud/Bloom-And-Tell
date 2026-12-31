import { useMemo, useState } from 'react'
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Flower2,
  Camera,
  Mail,
  MessageCircle,
} from 'lucide-react'
import { downloadKeepsakePng } from '../utils/exportKeepsake'
import { buildShareUrl } from '../utils/shareLink'
import type { GiftMessage, PlacedStem, RibbonStyleId, WrapStyleId } from '../types'
import { BouquetDisplay } from './BouquetDisplay'
import { WaxSeal } from './WaxSeal'

interface SharePageProps {
  stems: PlacedStem[]
  wrapStyle: WrapStyleId
  ribbonStyle: RibbonStyleId
  message: GiftMessage
  onOpenGiftLink: (urlHashToken: string) => void
  onEditAgain: () => void
  onStartNew: () => void
}

export function SharePage({
  stems,
  wrapStyle,
  ribbonStyle,
  message,
  onOpenGiftLink,
  onEditAgain,
  onStartNew,
}: SharePageProps) {
  const [copied, setCopied] = useState(false)
  const [captionCopied, setCaptionCopied] = useState(false)
  const [exporting, setExporting] = useState(false)

  const shareUrl = useMemo(
    () => buildShareUrl({ stems, wrapStyle, ribbonStyle, message }),
    [stems, wrapStyle, ribbonStyle, message]
  )

  const token = shareUrl.split('#/gift/')[1] ?? ''
  const recipient = message.recipientName.trim() || 'you'
  const sender = message.isAnonymous ? 'Someone who cares for you' : message.senderName.trim() || 'a friend'
  const shareBlurb = `I arranged a digital bouquet for ${recipient} on Bloom & Tell 💐 Open it to watch it bloom and read my note:`

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2600)
    } catch {
      const inp = document.createElement('input')
      inp.value = shareUrl
      document.body.appendChild(inp)
      inp.select()
      document.execCommand('copy')
      inp.remove()
      setCopied(true)
      setTimeout(() => setCopied(false), 2600)
    }
  }

  const copyIgNote = async () => {
    try {
      await navigator.clipboard.writeText(`${shareBlurb} ${shareUrl}`)
      setCaptionCopied(true)
      setTimeout(() => setCaptionCopied(false), 2800)
    } catch {
      setCaptionCopied(true)
    }
  }

  const handleDownloadPng = async () => {
    setExporting(true)
    try {
      await downloadKeepsakePng({ stems, wrapStyle, ribbonStyle, message })
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-sage-plaid py-10 sm:py-16 px-4 sm:px-6 relative">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(252,249,242,0.18)_0%,rgba(92,70,54,0.15)_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl bg-cream-paper deckled-edge paper-shadow-lg px-6 py-9 sm:px-12 sm:py-12">
        <div
          className="washi-tape washi-tape-pink absolute -top-3 left-10 w-24 h-6 -rotate-3"
          aria-hidden="true"
        />
        <div
          className="washi-tape washi-tape-blue absolute -top-3 right-10 w-24 h-6 rotate-2"
          aria-hidden="true"
        />

        <div className="text-center">
          <div className="inline-block mb-3 -rotate-6">
            <WaxSeal color={message.waxSeal} size="lg" />
          </div>
          <p className="font-hand text-[16px] uppercase tracking-widest text-[#84664e]">
            stage 6 · sealed &amp; ready to send
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#5c4636] mt-1">
            Your Bouquet is Sealed
          </h1>
          <p className="font-script text-[27px] sm:text-[30px] text-[#7a5a47] mt-1.5 leading-snug">
            Everything is tucked inside this link — flowers, wrap, colors, wax seal, and your note from {sender}.
          </p>
        </div>

        {/* Mini keepsake bouquet glimpse */}
        <div className="my-6 max-w-[230px] mx-auto bg-[#fcf9f2] p-3 pb-4 deckled-edge paper-shadow-sm overflow-hidden">
          <BouquetDisplay stems={stems} wrapStyle={wrapStyle} ribbonStyle={ribbonStyle} />
        </div>

        {/* Unique Shareable Link Box */}
        <div className="bg-[#fcf9f2] border border-[#d4c4aa] rounded-xl p-4 sm:p-5">
          <label className="block font-hand text-[16px] text-[#7a604b] mb-2">
            Your unique blooming gift link
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              onFocus={(e) => e.currentTarget.select()}
              className="flex-1 min-w-0 px-3.5 py-2.5 rounded-lg bg-[#f5ecdc]/70 border border-[#d6c7b0] font-sans text-[13px] text-[#5c4636] truncate focus:outline-none"
            />
            <button
              type="button"
              onClick={copyLink}
              className={`shrink-0 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg font-hand text-[18px] transition-colors cursor-pointer ${
                copied
                  ? 'bg-[#5d6f52] text-[#fcf9f2]'
                  : 'bg-[#a9636c] hover:bg-[#925058] text-[#fcf9f2]'
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>
          </div>
          <p className="font-sans text-[12px] text-[#8d745d] mt-2">
            No account needed — the link itself carries your complete bouquet arrangement and message.
          </p>
        </div>

        {/* Share Channels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${shareBlurb}\n${shareUrl}`)}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#e3e8dc] hover:bg-[#d5decb] border border-[#a9b99d] text-[#3d4d34] font-hand text-[18px] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send via WhatsApp</span>
          </a>

          <a
            href={`mailto:?subject=${encodeURIComponent(`A digital bouquet for ${recipient}`)}&body=${encodeURIComponent(`${shareBlurb}\n\n${shareUrl}`)}`}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#dce7ee] hover:bg-[#cddbe5] border border-[#9bb4c3] text-[#3f5968] font-hand text-[18px] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Send via Email</span>
          </a>

          <button
            type="button"
            onClick={copyIgNote}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#f4dfe1] hover:bg-[#ebd0d3] border border-[#cfa1a6] text-[#7c4047] font-hand text-[18px] transition-colors cursor-pointer"
          >
            {captionCopied ? <Check className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
            <span>{captionCopied ? 'Copied for Instagram!' : 'Copy for Instagram DM'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={exporting}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#f3ead9] hover:bg-[#e8dbc4] border border-[#cdbfa7] text-[#5c4636] font-hand text-[18px] transition-colors cursor-pointer disabled:opacity-60"
          >
            <Download className="w-4 h-4" />
            <span>{exporting ? 'Painting card…' : 'Save Keepsake Image'}</span>
          </button>
        </div>

        {/* Preview as Recipient + Secondary Links */}
        <div className="mt-7 pt-6 border-t border-[#e2d4be] flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpenGiftLink(token)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#5d6f52] hover:bg-[#4b5c41] text-[#fcf9f2] font-hand text-[18px] cursor-pointer paper-shadow-sm"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open Gift Like Recipient</span>
          </button>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onEditAgain}
              className="font-hand text-[17px] text-[#7a604b] hover:text-[#5c4636] underline underline-offset-4 cursor-pointer"
            >
              Keep editing
            </button>
            <button
              type="button"
              onClick={onStartNew}
              className="inline-flex items-center gap-1 font-hand text-[17px] text-[#a9636c] hover:text-[#84454d] underline underline-offset-4 cursor-pointer"
            >
              <Flower2 className="w-3.5 h-3.5" />
              <span>Make another</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
