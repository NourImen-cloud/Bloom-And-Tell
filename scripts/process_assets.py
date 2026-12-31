"""
Process raw watercolor botanical JPGs into crisp transparent PNG cutouts
and generate authentic petal-only HSV color variants so stems & leaves
always remain naturally sage green!
"""
import os
import sys
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

RAW_DIR = Path("public/images/raw")
OUT_FLOWERS = Path("public/images/flowers")
OUT_WRAPS = Path("public/images/wraps")
OUT_ROOT = Path("public/images")

for d in (OUT_FLOWERS, OUT_WRAPS, OUT_ROOT):
    d.mkdir(parents=True, exist_ok=True)


def remove_white_bg_floodfill(img: Image.Image, white_thresh: int = 240, soft_band: int = 28) -> Image.Image:
    """
    Edge-connected flood-fill from image borders to remove flat pure white
    backgrounds while preserving bright cream/white petals INSIDE closed outlines
    (like daisies, chamomile, baby's breath, and cream highlights).
    Applies a subtle distance-based soft feather so watercolor edges stay lush.
    """
    rgba = img.convert("RGBA")
    arr = np.array(rgba, dtype=np.float32)
    h, w, _ = arr.shape
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    # Measure closeness to pure white & low saturation (neutral background)
    brightness = (r + g + b) / 3.0
    max_c = np.maximum(np.maximum(r, g), b)
    min_c = np.minimum(np.minimum(r, g), b)
    sat = max_c - min_c  # 0..255

    # Candidate background pixels: very bright AND low saturation
    is_bg_candidate = (brightness >= white_thresh) & (sat <= 22)

    visited = np.zeros((h, w), dtype=bool)
    q = deque()

    # Seed from all 4 edges
    for x in range(w):
        for y in (0, h - 1):
            if is_bg_candidate[y, x] and not visited[y, x]:
                visited[y, x] = True
                q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if is_bg_candidate[y, x] and not visited[y, x]:
                visited[y, x] = True
                q.append((y, x))

    # 4-connected BFS flood fill
    while q:
        cy, cx = q.popleft()
        if cy > 0 and not visited[cy - 1, cx] and is_bg_candidate[cy - 1, cx]:
            visited[cy - 1, cx] = True
            q.append((cy - 1, cx))
        if cy + 1 < h and not visited[cy + 1, cx] and is_bg_candidate[cy + 1, cx]:
            visited[cy + 1, cx] = True
            q.append((cy + 1, cx))
        if cx > 0 and not visited[cy, cx - 1] and is_bg_candidate[cy, cx - 1]:
            visited[cy, cx - 1] = True
            q.append((cy, cx - 1))
        if cx + 1 < w and not visited[cy, cx + 1] and is_bg_candidate[cy, cx + 1]:
            visited[cy, cx + 1] = True
            q.append((cy, cx + 1))

    # Also remove tiny enclosed pure-white gaps ONLY if they are extremely white & near neutral
    # (helps between baby's breath twigs, eucalyptus leaves, and hydrangea loops)
    alpha = np.where(visited, 0.0, 255.0)

    # Anti-halo feathering on immediate neighbors of removed background
    bg_mask_img = Image.fromarray((visited * 255).astype(np.uint8), mode="L")
    dilated = np.array(bg_mask_img.filter(ImageFilter.MaxFilter(5))) > 127
    fringe = dilated & (~visited)

    # Smooth alpha for fringe pixels proportional to darkness/saturation
    fringe_bg_score = np.clip((brightness - (white_thresh - soft_band)) / soft_band, 0.0, 1.0)
    fringe_sat_protect = np.clip(1.0 - (sat / 36.0), 0.0, 1.0)
    fringe_alpha = 255.0 * (1.0 - fringe_bg_score * fringe_sat_protect)
    alpha = np.where(fringe, np.minimum(alpha, fringe_alpha), alpha)

    # Slight decontamination on semi-transparent fringe pixels so white halo disappears on gingham/kraft
    norm_a = np.clip(alpha / 255.0, 0.08, 1.0)
    mask_decon = fringe & (alpha < 245) & (alpha > 15)
    for c in range(3):
        est = (arr[:, :, c] - 255.0 * (1.0 - norm_a)) / norm_a
        arr[:, :, c] = np.where(mask_decon, np.clip(est, 0, 255), arr[:, :, c])

    arr[:, :, 3] = np.clip(alpha, 0, 255)
    return Image.fromarray(arr.astype(np.uint8), mode="RGBA")


def remove_interior_white_holes(rgba: Image.Image, min_brightness: int = 247, max_sat: int = 10) -> Image.Image:
    """Carefully clear bright enclosed holes between stems/twigs (used for airy sprigs)."""
    arr = np.array(rgba, dtype=np.float32)
    r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]
    brightness = (r + g + b) / 3.0
    sat = np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)
    hole = (a > 200) & (brightness >= min_brightness) & (sat <= max_sat)
    arr[:, :, 3] = np.where(hole, 0.0, a)
    return Image.fromarray(arr.astype(np.uint8), mode="RGBA")


def trim_and_resize(rgba: Image.Image, max_dim: int = 620, pad: int = 12) -> Image.Image:
    """Crop tightly around visible pixels with small clean padding, and resize."""
    bbox = rgba.getbbox()
    if bbox:
        rgba = rgba.crop(bbox)
    w, h = rgba.size
    if max(w, h) > max_dim:
        scale = max_dim / max(w, h)
        rgba = rgba.resize((int(w * scale), int(h * scale)), Image.Resampling.LANCZOS)
    cw, ch = rgba.size
    canvas = Image.new("RGBA", (cw + pad * 2, ch + pad * 2), (0, 0, 0, 0))
    canvas.paste(rgba, (pad, pad))
    return canvas


def rgb_to_hsv_np(rgb: np.ndarray) -> np.ndarray:
    """rgb in 0..1 shape (..., 3) -> hsv in (0..360, 0..1, 0..1)"""
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    maxc = np.maximum(np.maximum(r, g), b)
    minc = np.minimum(np.minimum(r, g), b)
    diff = maxc - minc
    h = np.zeros_like(maxc)

    mask = diff > 1e-6
    mr = mask & (maxc == r)
    mg = mask & (maxc == g)
    mb = mask & (maxc == b)
    h[mr] = ((g[mr] - b[mr]) / diff[mr]) % 6.0
    h[mg] = ((b[mg] - r[mg]) / diff[mg]) + 2.0
    h[mb] = ((r[mb] - g[mb]) / diff[mb]) + 4.0
    h = (h * 60.0) % 360.0

    s = np.where(maxc > 1e-6, diff / maxc, 0.0)
    v = maxc
    return np.stack([h, s, v], axis=-1)


def hsv_to_rgb_np(hsv: np.ndarray) -> np.ndarray:
    h, s, v = hsv[..., 0] % 360.0, np.clip(hsv[..., 1], 0, 1), np.clip(hsv[..., 2], 0, 1)
    c = v * s
    x = c * (1.0 - np.abs(((h / 60.0) % 2.0) - 1.0))
    m = v - c
    hp = h / 60.0
    r = np.zeros_like(h)
    g = np.zeros_like(h)
    b = np.zeros_like(h)

    m0 = (hp >= 0) & (hp < 1)
    m1 = (hp >= 1) & (hp < 2)
    m2 = (hp >= 2) & (hp < 3)
    m3 = (hp >= 3) & (hp < 4)
    m4 = (hp >= 4) & (hp < 5)
    m5 = (hp >= 5) & (hp < 6)

    r[m0], g[m0], b[m0] = c[m0], x[m0], 0
    r[m1], g[m1], b[m1] = x[m1], c[m1], 0
    r[m2], g[m2], b[m2] = 0, c[m2], x[m2]
    r[m3], g[m3], b[m3] = 0, x[m3], c[m3]
    r[m4], g[m4], b[m4] = x[m4], 0, c[m4]
    r[m5], g[m5], b[m5] = c[m5], 0, x[m5]

    return np.stack([r + m, g + m, b + m], axis=-1)


def recolor_petals(
    rgba: Image.Image,
    target_hue_ranges: list[tuple[float, float]],
    new_hue: float | None = None,
    hue_shift: float = 0.0,
    sat_mult: float = 1.0,
    val_mult: float = 1.0,
    min_sat: float = 0.05,
    max_y_frac: float = 0.72,
    exclude_green: bool = True,
) -> Image.Image:
    """
    Smoothly shifts petal color in HSV while protecting green sage stems/leaves
    and lower stem region!
    """
    arr = np.array(rgba, dtype=np.float32)
    h_img, w_img, _ = arr.shape
    rgb = arr[:, :, :3] / 255.0
    hsv = rgb_to_hsv_np(rgb)
    hue, sat, val = hsv[..., 0], hsv[..., 1], hsv[..., 2]

    # Spatial vertical mask so stems near bottom stay untouched
    yy = np.linspace(0, 1, h_img)[:, None]
    y_weight = np.clip((max_y_frac - yy) / 0.14, 0.0, 1.0)

    # Hue mask with soft feathering
    h_mask = np.zeros_like(hue)
    for lo, hi in target_hue_ranges:
        if lo <= hi:
            inside = (hue >= lo) & (hue <= hi)
            dist = np.minimum(hue - lo, hi - hue)
        else:
            # wraps around 360 (reds/pinks)
            inside = (hue >= lo) | (hue <= hi)
            d1 = np.where(hue >= lo, hue - lo, hue + 360 - lo)
            d2 = np.where(hue <= hi, hi - hue, hi + 360 - hue)
            dist = np.minimum(d1, d2)
        soft = np.where(inside, np.clip(dist / 12.0 + 0.35, 0.0, 1.0), 0.0)
        h_mask = np.maximum(h_mask, soft)

    sat_weight = np.clip((sat - min_sat) / 0.08, 0.0, 1.0)
    mask = h_mask * sat_weight * y_weight * (arr[:, :, 3] > 20)

    if exclude_green:
        # Protect muted sage greens (hue 62..165)
        is_green = (hue >= 62) & (hue <= 165) & (sat > 0.06)
        mask = np.where(is_green, 0.0, mask)

    out_hsv = hsv.copy()
    if new_hue is not None:
        # Circular blend toward new_hue
        delta = ((new_hue - hue + 540.0) % 360.0) - 180.0
        out_hsv[..., 0] = (hue + delta * mask) % 360.0
    elif hue_shift != 0.0:
        out_hsv[..., 0] = (hue + hue_shift * mask) % 360.0

    out_hsv[..., 1] = np.clip(sat * (1.0 + (sat_mult - 1.0) * mask), 0.0, 1.0)
    out_hsv[..., 2] = np.clip(val * (1.0 + (val_mult - 1.0) * mask), 0.0, 1.0)

    out_rgb = np.clip(hsv_to_rgb_np(out_hsv) * 255.0, 0, 255)
    out = arr.copy()
    out[:, :, :3] = out_rgb
    return Image.fromarray(out.astype(np.uint8), mode="RGBA")


def tint_white_petals(
    rgba: Image.Image,
    tint_rgb: tuple[int, int, int],
    strength: float = 0.28,
    max_y_frac: float = 0.68,
) -> Image.Image:
    """Gently watercolor-glaze creamy white petals (daisy, chamomile, baby's breath)
    while preserving golden centers & green stems."""
    arr = np.array(rgba, dtype=np.float32)
    h_img, _, _ = arr.shape
    rgb = arr[:, :, :3] / 255.0
    hsv = rgb_to_hsv_np(rgb)
    hue, sat, val = hsv[..., 0], hsv[..., 1], hsv[..., 2]

    yy = np.linspace(0, 1, h_img)[:, None]
    y_weight = np.clip((max_y_frac - yy) / 0.14, 0.0, 1.0)

    # White/neutral bright petals have LOW saturation and HIGH value
    is_petal = np.clip((0.28 - sat) / 0.16, 0.0, 1.0) * np.clip((val - 0.58) / 0.2, 0.0, 1.0)
    # Protect green/olive hues just in case
    not_green = ~((hue >= 62) & (hue <= 165) & (sat > 0.07))
    mask = is_petal * y_weight * not_green * (arr[:, :, 3] > 20) * strength

    tint = np.array(tint_rgb, dtype=np.float32).reshape(1, 1, 3)
    out = arr.copy()
    # Multiply-style watercolor glaze preserves shading!
    glazed = arr[:, :, :3] * (tint / 255.0)
    out[:, :, :3] = arr[:, :, :3] * (1.0 - mask[..., None]) + glazed * mask[..., None]
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), mode="RGBA")


def tint_ribbon(rgba: Image.Image, new_hue: float, sat_mult: float = 0.9, val_mult: float = 1.0) -> Image.Image:
    arr = np.array(rgba, dtype=np.float32)
    hsv = rgb_to_hsv_np(arr[:, :, :3] / 255.0)
    hsv[..., 0] = new_hue
    hsv[..., 1] = np.clip(hsv[..., 1] * sat_mult, 0, 1)
    hsv[..., 2] = np.clip(hsv[..., 2] * val_mult, 0, 1)
    out = arr.copy()
    out[:, :, :3] = np.clip(hsv_to_rgb_np(hsv) * 255.0, 0, 255)
    return Image.fromarray(out.astype(np.uint8), mode="RGBA")


def process_all(mapping: dict[str, str]):
    # 1. Storefront cottage (higher res)
    if "storefront" in mapping and Path(mapping["storefront"]).exists():
        img = Image.open(mapping["storefront"])
        cut = remove_white_bg_floodfill(img, white_thresh=241, soft_band=26)
        cut = trim_and_resize(cut, max_dim=1150, pad=18)
        cut.save(OUT_ROOT / "storefront.png", optimize=True)
        print("Saved storefront.png")

    # 2. Wraps
    if mapping.get("kraft_wrap") and Path(mapping["kraft_wrap"]).is_file():
        img = Image.open(mapping["kraft_wrap"])
        cut = remove_white_bg_floodfill(img, white_thresh=238, soft_band=28)
        cut = trim_and_resize(cut, max_dim=780, pad=12)
        cut.save(OUT_WRAPS / "kraft.png", optimize=True)
        print("Saved wraps/kraft.png")

    if mapping.get("linen_wrap") and Path(mapping["linen_wrap"]).is_file():
        img = Image.open(mapping["linen_wrap"])
        cut = remove_white_bg_floodfill(img, white_thresh=244, soft_band=18)
        cut = trim_and_resize(cut, max_dim=780, pad=12)
        cut.save(OUT_WRAPS / "linen.png", optimize=True)
        print("Saved wraps/linen.png")

    # 3. Ribbon bows
    if mapping.get("bow") and Path(mapping["bow"]).is_file():
        img = Image.open(mapping["bow"])
        cut = remove_white_bg_floodfill(img, white_thresh=240, soft_band=24)
        cut = trim_and_resize(cut, max_dim=420, pad=10)
        cut.save(OUT_WRAPS / "bow-pink.png", optimize=True)
        tint_ribbon(cut, new_hue=202, sat_mult=0.88, val_mult=0.98).save(OUT_WRAPS / "bow-blue.png", optimize=True)
        tint_ribbon(cut, new_hue=96, sat_mult=0.68, val_mult=0.92).save(OUT_WRAPS / "bow-sage.png", optimize=True)
        print("Saved wraps/bow-*.png")

    # 4. Flowers + authentic petal color variants
    pink_ranges = [(300, 360), (0, 28)]
    yellow_ranges = [(22, 62)]
    blue_purple_ranges = [(185, 315)]

    def load_cut(key: str, airy: bool = False, thresh: int = 239) -> Image.Image | None:
        if not mapping.get(key) or not Path(mapping[key]).is_file():
            print(f"MISSING {key}")
            return None
        img = Image.open(mapping[key])
        cut = remove_white_bg_floodfill(img, white_thresh=thresh, soft_band=26)
        if airy:
            cut = remove_interior_white_holes(cut, min_brightness=246, max_sat=12)
        return trim_and_resize(cut, max_dim=620, pad=14)

    # ROSE (clear any enclosed white triangle between stem, leaf & petals)
    rose = load_cut("rose")
    if rose:
        rarr = np.array(rose, dtype=np.float32)
        rh, _, _ = rarr.shape
        ry = np.linspace(0, 1, rh)[:, None]
        rb = (rarr[:, :, 0] + rarr[:, :, 1] + rarr[:, :, 2]) / 3.0
        rs = np.maximum(np.maximum(rarr[:, :, 0], rarr[:, :, 1]), rarr[:, :, 2]) - np.minimum(np.minimum(rarr[:, :, 0], rarr[:, :, 1]), rarr[:, :, 2])
        # Only remove pure-white enclosed gaps in the lower half (below petal crown)
        hole = (ry > 0.42) & (rarr[:, :, 3] > 200) & (rb >= 244) & (rs <= 12)
        rarr[:, :, 3] = np.where(hole, 0.0, rarr[:, :, 3])
        rose = Image.fromarray(rarr.astype(np.uint8), mode="RGBA")
        rose.save(OUT_FLOWERS / "rose_dusty-pink.png", optimize=True)
        recolor_petals(rose, pink_ranges, sat_mult=0.18, val_mult=1.08, max_y_frac=0.64).save(OUT_FLOWERS / "rose_ivory.png", optimize=True)
        recolor_petals(rose, pink_ranges, new_hue=346, sat_mult=1.35, val_mult=0.68, max_y_frac=0.64).save(OUT_FLOWERS / "rose_burgundy.png", optimize=True)
        recolor_petals(rose, pink_ranges, new_hue=206, sat_mult=0.88, val_mult=0.98, max_y_frac=0.64).save(OUT_FLOWERS / "rose_powder-blue.png", optimize=True)
        print("Saved rose variants")

    # SUNFLOWER
    sun = load_cut("sunflower")
    if sun:
        sun.save(OUT_FLOWERS / "sunflower_golden.png", optimize=True)
        recolor_petals(sun, yellow_ranges, new_hue=25, sat_mult=1.08, val_mult=0.92, max_y_frac=0.62).save(OUT_FLOWERS / "sunflower_honey.png", optimize=True)
        recolor_petals(sun, yellow_ranges, new_hue=47, sat_mult=0.58, val_mult=1.08, max_y_frac=0.62).save(OUT_FLOWERS / "sunflower_butter.png", optimize=True)
        print("Saved sunflower variants")

    # TULIP
    tulip = load_cut("tulip")
    if tulip:
        tulip.save(OUT_FLOWERS / "tulip_blush.png", optimize=True)
        recolor_petals(tulip, pink_ranges, new_hue=44, sat_mult=0.98, val_mult=1.06, max_y_frac=0.55).save(OUT_FLOWERS / "tulip_butter.png", optimize=True)
        recolor_petals(tulip, pink_ranges, sat_mult=0.14, val_mult=1.09, max_y_frac=0.55).save(OUT_FLOWERS / "tulip_ivory.png", optimize=True)
        recolor_petals(tulip, pink_ranges, new_hue=292, sat_mult=0.78, val_mult=0.96, max_y_frac=0.55).save(OUT_FLOWERS / "tulip_lilac.png", optimize=True)
        print("Saved tulip variants")

    # DAISY
    daisy = load_cut("daisy", airy=True, thresh=243)
    if daisy:
        daisy.save(OUT_FLOWERS / "daisy_cream.png", optimize=True)
        tint_white_petals(daisy, (232, 166, 174), strength=0.45, max_y_frac=0.60).save(OUT_FLOWERS / "daisy_blush.png", optimize=True)
        tint_white_petals(daisy, (158, 194, 218), strength=0.44, max_y_frac=0.60).save(OUT_FLOWERS / "daisy_sky.png", optimize=True)
        print("Saved daisy variants")

    # LAVENDER
    lav = load_cut("lavender", airy=True)
    if lav:
        lav.save(OUT_FLOWERS / "lavender_violet.png", optimize=True)
        recolor_petals(lav, blue_purple_ranges, new_hue=208, sat_mult=0.88, val_mult=1.02, max_y_frac=0.66).save(OUT_FLOWERS / "lavender_blue.png", optimize=True)
        recolor_petals(lav, blue_purple_ranges, new_hue=318, sat_mult=0.85, val_mult=1.0, max_y_frac=0.66).save(OUT_FLOWERS / "lavender_rose.png", optimize=True)
        print("Saved lavender variants")

    # PEONY
    peony = load_cut("peony")
    if peony:
        peony.save(OUT_FLOWERS / "peony_blush.png", optimize=True)
        recolor_petals(peony, pink_ranges, sat_mult=0.14, val_mult=1.08, max_y_frac=0.66).save(OUT_FLOWERS / "peony_ivory.png", optimize=True)
        recolor_petals(peony, pink_ranges, new_hue=18, sat_mult=1.05, val_mult=1.02, max_y_frac=0.66).save(OUT_FLOWERS / "peony_peach.png", optimize=True)
        print("Saved peony variants")

    # HYDRANGEA
    hyd = load_cut("hydrangea")
    if hyd:
        hyd.save(OUT_FLOWERS / "hydrangea_powder-blue.png", optimize=True)
        recolor_petals(hyd, blue_purple_ranges, new_hue=342, sat_mult=0.92, val_mult=1.02, max_y_frac=0.66).save(OUT_FLOWERS / "hydrangea_blush.png", optimize=True)
        recolor_petals(hyd, blue_purple_ranges, new_hue=248, sat_mult=0.96, val_mult=0.98, max_y_frac=0.66).save(OUT_FLOWERS / "hydrangea_periwinkle.png", optimize=True)
        recolor_petals(hyd, blue_purple_ranges, new_hue=96, sat_mult=0.52, val_mult=1.04, max_y_frac=0.66, exclude_green=False).save(OUT_FLOWERS / "hydrangea_sage.png", optimize=True)
        print("Saved hydrangea variants")

    # CHAMOMILE
    cham = load_cut("chamomile", airy=True, thresh=243)
    if cham:
        cham.save(OUT_FLOWERS / "chamomile_cream.png", optimize=True)
        tint_white_petals(cham, (238, 224, 146), strength=0.42, max_y_frac=0.68).save(OUT_FLOWERS / "chamomile_lemon.png", optimize=True)
        print("Saved chamomile variants")

    # EUCALYPTUS
    euc = load_cut("eucalyptus", airy=True)
    if euc:
        euc.save(OUT_FLOWERS / "eucalyptus_sage.png", optimize=True)
        recolor_petals(euc, [(75, 175)], new_hue=156, sat_mult=0.62, val_mult=1.08, max_y_frac=0.95, exclude_green=False).save(OUT_FLOWERS / "eucalyptus_silver.png", optimize=True)
        print("Saved eucalyptus variants")

    # BABY'S BREATH
    bb = load_cut("babysbreath", airy=True, thresh=242)
    if bb:
        bb.save(OUT_FLOWERS / "babysbreath_ivory.png", optimize=True)
        tint_white_petals(bb, (232, 178, 184), strength=0.42, max_y_frac=0.80).save(OUT_FLOWERS / "babysbreath_blush.png", optimize=True)
        print("Saved babysbreath variants")


if __name__ == "__main__":
    artifact = Path(r"C:\Users\lenovo\.gemini\antigravity\brain\61335077-f94f-492e-82be-f0ca7925ba0d")
    def find_latest(pattern: str) -> str:
        matches = sorted(artifact.glob(pattern))
        return str(matches[-1]) if matches else ""

    mapping = {
        "storefront": find_latest("vintage_flower_shop_cottage_*.jpg"),
        "rose": find_latest("dusty_pink_garden_rose_*.jpg"),
        "sunflower": find_latest("vintage_watercolor_sunflower_*.jpg"),
        "tulip": find_latest("dusty_pink_tulip_*.jpg"),
        "daisy": find_latest("white_daisy_botanical_*.jpg"),
        "lavender": find_latest("lavender_sprig_botanical_*.jpg"),
        "peony": find_latest("botanical_peony_watercolor_*.jpg"),
        "hydrangea": find_latest("powder_blue_hydrangea_*.jpg"),
        "chamomile": find_latest("chamomile_botanical_spray_*.jpg"),
        "eucalyptus": find_latest("eucalyptus_sprig_watercolor_*.jpg"),
        "babysbreath": find_latest("babys_breath_gypsophila_*.jpg"),
        "kraft_wrap": find_latest("empty_kraft_bouquet_cone_*.jpg"),
        "linen_wrap": find_latest("empty_florist_wrap_cone_*.jpg"),
        "bow": find_latest("*ribbon*bow*.jpg") or find_latest("*silk*bow*.jpg") or find_latest("*pink*bow*.jpg"),
    }
    print("Asset mapping:", {k: (Path(v).name if v else None) for k, v in mapping.items()})
    process_all(mapping)
