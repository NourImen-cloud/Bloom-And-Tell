import { FLOWER_MAP, buildMeaningSummary, getFlowerVariantSrc } from '../data/flowers'
import type { SharedGiftData } from '../utils/shareLink'

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

/**
 * Generates a high-resolution vintage sage gingham keepsake PNG card
 * containing the arranged bouquet, message, and flower meaning note,
 * perfect for saving or sharing on Instagram Stories / Messages!
 */
export async function downloadKeepsakePng(data: SharedGiftData): Promise<void> {
  const W = 1080
  const H = 1480
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // 1. Sage gingham background
  ctx.fillStyle = '#e5e9de'
  ctx.fillRect(0, 0, W, H)
  try {
    const tile = await loadImage('/textures/sage-gingham.jpg')
    const pat = ctx.createPattern(tile, 'repeat')
    if (pat) {
      ctx.fillStyle = pat
      ctx.fillRect(0, 0, W, H)
    }
  } catch {
    // fallback subtle CSS-like gingham
    ctx.fillStyle = 'rgba(143,161,129,0.22)'
    for (let x = 0; x < W; x += 64) ctx.fillRect(x, 0, 32, H)
    for (let y = 0; y < H; y += 64) ctx.fillRect(0, y, W, 32)
  }

  // 2. Inner cream paper card with soft shadow
  const pad = 64
  ctx.save()
  ctx.shadowColor = 'rgba(92,70,54,0.22)'
  ctx.shadowBlur = 32
  ctx.shadowOffsetY = 12
  ctx.fillStyle = '#fbf7ef'
  ctx.fillRect(pad, pad, W - pad * 2, H - pad * 2)
  ctx.restore()

  ctx.strokeStyle = 'rgba(130,101,77,0.28)'
  ctx.lineWidth = 2
  ctx.strokeRect(pad + 18, pad + 18, W - (pad + 18) * 2, H - (pad + 18) * 2)

  // Brand header
  ctx.textAlign = 'center'
  ctx.fillStyle = '#84664e'
  ctx.font = '24px "Patrick Hand", cursive, sans-serif'
  ctx.fillText('BLOOM & TELL', W / 2, 148)

  ctx.fillStyle = '#5c4636'
  ctx.font = 'italic 46px "Cormorant Garamond", Georgia, serif'
  const headerLine = data.message.recipientName.trim()
    ? `For ${data.message.recipientName.trim()}`
    : 'A Bouquet Made For You'
  ctx.fillText(headerLine, W / 2, 206)

  // 3. Draw Bouquet inside centered frame
  const bx = 220
  const by = 240
  const bw = 640
  const bh = 680

  // Wrap back
  if (data.wrapStyle === 'kraft' || data.wrapStyle === 'linen') {
    try {
      const wrapImg = await loadImage(
        data.wrapStyle === 'kraft' ? '/images/wraps/kraft.png' : '/images/wraps/linen.png'
      )
      const ww = bw * 0.56
      const wh = (wrapImg.height / wrapImg.width) * ww
      ctx.drawImage(wrapImg, bx + (bw - ww) / 2, by + bh * 0.6 - wh / 2, ww, wh)
    } catch {
      /* optional wrap */
    }
  } else if (data.wrapStyle === 'gingham') {
    ctx.save()
    ctx.fillStyle = 'rgba(143,161,129,0.52)'
    ctx.beginPath()
    ctx.moveTo(bx + bw * 0.34, by + bh * 0.38)
    ctx.lineTo(bx + bw * 0.66, by + bh * 0.38)
    ctx.lineTo(bx + bw * 0.56, by + bh * 0.84)
    ctx.lineTo(bx + bw * 0.44, by + bh * 0.84)
    ctx.closePath()
    ctx.fill()
    ctx.restore()
  }

  // Draw ordered flower stems
  const sorted = [...data.stems].sort((a, b) => a.zIndex - b.zIndex)
  for (const stem of sorted) {
    const def = FLOWER_MAP[stem.flowerId]
    if (!def) continue
    try {
      const img = await loadImage(getFlowerVariantSrc(stem.flowerId, stem.colorId))
      const drawW = (def.baseWidth / 540) * bw
      const drawH = (img.height / img.width) * drawW
      const cx = bx + (stem.x / 100) * bw
      const cy = by + (stem.y / 100) * bh

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate((stem.rotation * Math.PI) / 180)
      ctx.scale(stem.scale * (stem.flipX ? -1 : 1), stem.scale)
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH)
      ctx.restore()
    } catch {
      /* skip broken stem */
    }
  }

  // Front wrap pocket overlay
  if (data.wrapStyle === 'kraft' || data.wrapStyle === 'linen' || data.wrapStyle === 'gingham') {
    ctx.save()
    ctx.fillStyle =
      data.wrapStyle === 'kraft'
        ? '#c7a278'
        : data.wrapStyle === 'linen'
          ? '#efe6d5'
          : '#b7c6ab'
    ctx.beginPath()
    ctx.moveTo(bx + bw * 0.32, by + bh * 0.57)
    ctx.lineTo(bx + bw * 0.5, by + bh * 0.64)
    ctx.lineTo(bx + bw * 0.68, by + bh * 0.57)
    ctx.lineTo(bx + bw * 0.55, by + bh * 0.87)
    ctx.lineTo(bx + bw * 0.45, by + bh * 0.87)
    ctx.closePath()
    ctx.fill()
    ctx.restore()
  }

  // Subtle ribbon knot accent
  if (data.ribbonStyle !== 'none') {
    ctx.save()
    ctx.fillStyle =
      data.ribbonStyle === 'blue-bow'
        ? '#92aebf'
        : data.ribbonStyle === 'sage-twine'
          ? '#8a7456'
          : '#d39097'
    ctx.beginPath()
    ctx.ellipse(bx + bw * 0.43, by + bh * 0.72, 34, 18, -0.25, 0, Math.PI * 2)
    ctx.ellipse(bx + bw * 0.57, by + bh * 0.72, 34, 18, 0.25, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(bx + bw * 0.5, by + bh * 0.72, 13, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  // 4. Message Box
  ctx.fillStyle = '#5c4636'
  ctx.font = '44px "Caveat", cursive, Georgia, serif'
  const text =
    data.message.body.trim() ||
    'Just a little reminder that you make the world more beautiful.'

  const maxLineW = 790
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const w of words) {
    const test = line ? `${line} ${w}` : w
    if (ctx.measureText(test).width > maxLineW) {
      lines.push(line)
      line = w
    } else {
      line = test
    }
  }
  if (line) lines.push(line)

  let ty = 1005
  lines.slice(0, 6).forEach((ln) => {
    ctx.fillText(ln, W / 2, ty)
    ty += 52
  })

  // Signature
  ctx.fillStyle = '#8a6c56'
  ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif'
  const fromLine = data.message.isAnonymous
    ? '— Someone who cares for you'
    : `— ${data.message.senderName.trim() || 'A friend'}`
  ctx.fillText(fromLine, W / 2, ty + 28)

  // Poetic flower meaning footer
  const { poeticLine } = buildMeaningSummary(data.stems.map((s) => s.flowerId))
  ctx.strokeStyle = 'rgba(130,101,77,0.22)'
  ctx.beginPath()
  ctx.moveTo(220, 1286)
  ctx.lineTo(W - 220, 1286)
  ctx.stroke()

  ctx.fillStyle = '#7a604b'
  ctx.font = '24px "Patrick Hand", cursive, sans-serif'
  ctx.fillText(poeticLine.slice(0, 96), W / 2, 1330)

  const a = document.createElement('a')
  a.download = `bloom-and-tell-${(data.message.recipientName || 'bouquet').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`
  a.href = canvas.toDataURL('image/png')
  a.click()
}
