#!/usr/bin/env node
// Derives the design.md "primary family" tokens from one brand color, keeping WCAG AA.
// Usage: node .claude/skills/frontend-kit/scripts/primary-color.mjs "#7C3AED"
// Prints a JSON object: the CSS variable values to write into design.md §2 and src/index.css,
// plus any warnings (low contrast fixes, hue collisions with status/category colors).

const input = (process.argv[2] || '').trim()
if (!/^#?[0-9a-f]{6}$/i.test(input)) {
  console.error('Usage: primary-color.mjs <#RRGGBB>')
  process.exit(1)
}

const hexToRgb = (h) => {
  h = h.replace('#', '')
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
}
const rgbToHex = (rgb) =>
  '#' + rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('').toUpperCase()

const lum = (hex) => {
  const c = hexToRgb(hex).map((v) => {
    v /= 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

const rgbToHsl = ([r, g, b]) => {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0, s = 0
  const l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4
    h *= 60
  }
  return [h, s, l]
}
const hslToRgb = ([h, s, l]) => {
  const k = (n) => (n + h / 30) % 12
  const a = s * Math.min(l, 1 - l)
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))
  return [f(0) * 255, f(8) * 255, f(4) * 255]
}

// Darken (lower HSL lightness) until `fg` on it — or it on `bg` — reaches `target`.
const darkenUntil = (hex, test) => {
  let [h, s, l] = rgbToHsl(hexToRgb(hex))
  let out = hex
  while (!test(out) && l > 0.05) {
    l -= 0.005
    out = rgbToHex(hslToRgb([h, s, l]))
  }
  return out
}
const mix = (hex, withHex, amount) => {
  const a = hexToRgb(hex), b = hexToRgb(withHex)
  return rgbToHex(a.map((v, i) => v * amount + b[i] * (1 - amount)))
}

const raw = ('#' + input.replace('#', '')).toUpperCase()
const INK = '#131519'
const WHITE = '#FFFFFF'
const warnings = []

// --primary + --primary-foreground
let primary = raw
let primaryForeground = WHITE
if (contrast(WHITE, raw) < 4.5) {
  const darker = darkenUntil(raw, (c) => contrast(WHITE, c) >= 4.5)
  const shift = rgbToHsl(hexToRgb(raw))[2] - rgbToHsl(hexToRgb(darker))[2]
  if (shift > 0.18 && contrast(INK, raw) >= 4.5) {
    // A light brand color (yellow, lime, sky): keep it and put dark ink on it instead.
    primaryForeground = INK
    warnings.push(`${raw} is light, so button labels use dark ink (${INK}) instead of white.`)
  } else {
    primary = darker
    warnings.push(`${raw} fails AA with white text (${contrast(WHITE, raw).toFixed(2)}:1); --primary darkened to ${darker} (${contrast(WHITE, darker).toFixed(2)}:1). ${raw} is kept as --chart-1.`)
  }
}

// links and focus need the primary readable as text on white
const primaryText = contrast(primary, WHITE) >= 4.5 ? primary : darkenUntil(primary, (c) => contrast(c, WHITE) >= 4.5)
if (primaryText !== primary) warnings.push(`Text links on white need ${primaryText} (use text-primary-soft-foreground for links).`)

const primarySoft = mix(raw, WHITE, 0.09)
const primarySoftForeground = darkenUntil(raw, (c) => contrast(c, primarySoft) >= 4.5)
const chart1 = contrast(raw, WHITE) >= 3 ? raw : darkenUntil(raw, (c) => contrast(c, WHITE) >= 3)

// Hue collisions with colors that already carry a meaning in design.md §3.
const [hue, sat] = rgbToHsl(hexToRgb(raw))
const taken = [
  { name: '--success (green: good outcome / Treasury)', hue: 151 },
  { name: '--warning (amber: needs you / Spend)', hue: 35 },
  { name: '--destructive (red)', hue: 356 },
  { name: '--chart-2 (purple: collected / Receivables)', hue: 267 },
  { name: '--chart-5 (pink: Close)', hue: 337 },
]
const hueDist = (a, b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b))
if (sat > 0.3) {
  for (const t of taken) {
    if (hueDist(hue, t.hue) < 22) {
      warnings.push(`Hue ${Math.round(hue)}° collides with ${t.name}. Recolor that role (e.g. give it the old blue #2E79F6) so one hue never means two things.`)
    }
  }
}
if (sat <= 0.15) warnings.push('Near-neutral primary: buttons will read as ink, not color. Fine for a monochrome brand; status colors become the only hues.')

console.log(JSON.stringify({
  input: raw,
  tokens: {
    '--primary': primary,
    '--primary-foreground': primaryForeground,
    '--primary-soft': primarySoft,
    '--primary-soft-foreground': primarySoftForeground,
    '--ring': primary,
    '--sidebar-primary': primary,
    '--sidebar-primary-foreground': primaryForeground,
    '--sidebar-ring': primary,
    '--chart-1': chart1,
  },
  contrast: {
    'primary-foreground on primary': +contrast(primaryForeground, primary).toFixed(2),
    'primary-soft-foreground on primary-soft': +contrast(primarySoftForeground, primarySoft).toFixed(2),
    'chart-1 on white': +contrast(chart1, WHITE).toFixed(2),
  },
  warnings,
}, null, 2))
