# Bloom & Tell

A nostalgic, hand-illustrated online flower shop where visitors pick blooms by their symbolic meaning, compose personalized watercolor bouquets stem by stem, seal them with a handwritten note, and send them as shareable digital gifts that gently bloom open.

---

## Concept

Unlike traditional flower shops that offer pre-made arrangements, **Bloom & Tell** turns visitors into bouquet designers. Every flower carries an emotional meaning, so each gift becomes a quiet, personal message crafted from chosen blooms, colors, wrapping, and handwritten words.

## Aesthetic & Design Direction

Inspired by vintage botanical journals, watercolor illustrations, woven gingham fabrics, and handmade scrapbooks:

- **Color Palette**
  - **Sage:** `#8fa181` (primary gingham, botanical accents)
  - **Cream:** `#f8f3e8` (paper canvas & stationery)
  - **Dusty Pink:** `#d89ca2` (wax seals, silk ribbon, accents)
  - **Powder Blue:** `#9cb6c4` (postcard stationery, awning hues)
  - **Warm Brown:** `#5c4636` (ink text, headings, subtle borders)
- **Typography**
  - **Cormorant Garamond** — Elegant serif headings & botanical names
  - **Patrick Hand** — Handwritten labels, tags, and notes
  - **Caveat** — Flowing personal messages & signatures
  - **Nunito** — Clean, readable interface text
- **Strategic Plaid Signature**
  - **Homepage:** Woven sage gingham backdrop framing the illustrated storefront cottage
  - **Flower Library:** Cream botanical journal paper with subtle plaid ribbon details
  - **Bouquet Studio:** Calm cream dotted canvas so flowers stand out clearly while arranging
  - **Message Editor:** Vintage stationery & lined paper textures
  - **Preview & Shared Gift:** Sage gingham keepsake frame surrounding the final bouquet

---

## The 6-Stage Experience

1. **Enter the Flower Shop** — Illustrated vintage storefront cottage, quick emotional mood entry points, and starter bouquet bundles.
2. **Flower Library** — 10 hand-painted watercolor stems (*Garden Rose, Sunflower, Tulip, Garden Daisy, Lavender, Garden Peony, Hydrangea, Chamomile, Silver Eucalyptus,* and *Baby's Breath*) with symbolic meanings, seasonal notes, mood filtering, search, authentic petal color variants, and a specimen detail modal.
3. **Bouquet Studio** — Interactive cream-paper workspace where visitors can click or drag stems onto the canvas, freely **drag, resize, rotate, flip, duplicate, reorder layers, and recolor petals**. Includes undo/redo, keyboard arrow nudging, 5 wrapping styles (*Kraft Paper, Sage Gingham, Cream Linen, Love Letter, Flatlay*), ribbon/twine ties, starter layouts, and a live floral meaning summary.
4. **Message Editor** — Customize stationery design (*Cream Linen, Botanical Journal, Sage Gingham, Powder Postcard, Dusty Pink Note*), handwriting font, occasion postage stamp, recipient & sender names (or anonymous), prompt ideas, and wax seal shade. Drafts automatically persist in `localStorage`.
5. **Final Preview** — Review the bouquet, handwritten note, and **The Language of Your Flowers** summary framed in sage gingham, with a button to play the blooming animation.
6. **Seal & Share Digital Gift** — Generates a self-contained, compressed `#/gift/<token>` URL encoding the entire arrangement, wrap, ribbon, and message with **zero backend required**. Supports copy link, WhatsApp, Email, Instagram DM caption copy, high-resolution **Keepsake PNG export**, and an animated recipient reveal with a sealed envelope, drifting petals, and staggered stem-by-stem bloom.

---

## Tech Stack

- **Framework:** [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Vite](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + custom vintage paper, wax seal, and animation styles
- **Icons:** [Lucide React](https://lucide.dev/)
- **Share Link Encoding:** [`lz-string`](https://github.com/pieroxy/lz-string) (compressed URL-safe hash payloads)
- **Asset Processing:** Python (`Pillow` + `NumPy`) edge-aware flood-fill background removal & HSV petal-only recoloring (`scripts/process_assets.py`)

---

## Project Structure

```text
bloom-and-tell/
├── public/
│   ├── favicon.svg
│   ├── images/
│   │   ├── flowers/          # Transparent watercolor stems & petal color variants
│   │   ├── wraps/            # Kraft paper & cream linen bouquet cones
│   │   └── storefront.png    # Illustrated flower shop cottage
│   └── textures/
│       └── sage-gingham.jpg  # Seamless sage gingham plaid tile
├── scripts/
│   └── process_assets.py     # Background removal & HSV petal recoloring pipeline
├── src/
│   ├── components/
│   │   ├── BouquetDisplay.tsx     # Bouquet renderer + staggered bloom animation
│   │   ├── GiftRecipientPage.tsx  # Sealed envelope & recipient bloom reveal
│   │   ├── Header.tsx             # Simple top navigation bar
│   │   ├── HomePage.tsx           # Stage 1: Storefront & mood entry
│   │   ├── LibraryPage.tsx        # Stage 2: Botanical journal library
│   │   ├── MeaningCard.tsx        # Symbolic floral meaning breakdown
│   │   ├── MessagePage.tsx        # Stage 4: Stationery & note editor
│   │   ├── PreviewPage.tsx        # Stage 5: Final keepsake preview
│   │   ├── SharePage.tsx          # Stage 6: Share link & PNG export
│   │   ├── StationeryCard.tsx     # Greeting card designs & wax seal
│   │   ├── StudioPage.tsx         # Stage 3: Interactive bouquet editor
│   │   └── WaxSeal.tsx            # Embossed botanical wax seal
│   ├── data/
│   │   ├── cards.ts               # Card designs, fonts, seals, prompts & presets
│   │   └── flowers.ts             # Flower catalog, meanings, wraps & ribbons
│   ├── utils/
│   │   ├── exportKeepsake.ts      # Offscreen HTML5 Canvas PNG card exporter
│   │   └── shareLink.ts           # Compact hash payload encoder/decoder
│   ├── App.tsx
│   ├── index.css
│   └── types.ts
├── index.html
├── package.json
└── vite.config.ts
```

