const PALETTES = {
  education: [['#12304A', '#0F8B78'], '#F4B942'],
  health: [['#0B2235', '#2D7DD2'], '#F4B942'],
  food: [['#0F8B78', '#18A77A'], '#FDF3DC'],
  housing: [['#1E4A6E', '#12304A'], '#F4B942'],
  emergency: [['#DC4C4C', '#C43C3C'], '#FFF'],
  community: [['#0F8B78', '#1E4A6E'], '#F4B942'],
  women: [['#7A3B8E', '#B060B0'], '#FFF'],
  elderly: [['#64748B', '#12304A'], '#F4B942'],
  water: [['#2D7DD2', '#0F8B78'], '#FFF'],
  youth: [['#F4B942', '#E5A72B'], '#12304A'],
  distribution: [['#18A77A', '#087563'], '#FFF'],
  volunteers: [['#0F8B78', '#12304A'], '#F4B942'],
  events: [['#2D7DD2', '#1E4A6E'], '#F4B942'],
  default: [['#12304A', '#0F8B78'], '#F4B942']
}

function hashStr(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0
  return Math.abs(h)
}

function encode(str) {
  return encodeURIComponent(str)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22')
}

export function svgImage({ title = '', category = 'default', seed = '', width = 900, height = 620 } = {}) {
  const palette = PALETTES[category] || PALETTES.default
  const [colors, dotColor] = palette
  const h = hashStr(seed + title)
  const cx = 120 + (h % 60)
  const cy = 90 + ((h >> 3) % 50)
  const r = 90 + ((h >> 5) % 110)
  const cx2 = width - 100 - ((h >> 7) % 80)
  const cy2 = height - 110 - ((h >> 9) % 60)
  const r2 = 70 + ((h >> 11) % 90)
  const angle = h % 360
  const label = title.length > 60 ? title.slice(0, 58) + '…' : title
  const [c1, c2] = colors
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.6" fill="rgba(255,255,255,0.10)"/>
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#g)"/>
  <rect width="${width}" height="${height}" fill="url(#grid)"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${dotColor}" opacity="0.16"/>
  <circle cx="${cx2}" cy="${cy2}" r="${r2}" fill="rgba(255,255,255,0.14)"/>
  <circle cx="${width / 2}" cy="${height / 2}" r="${r2 + 40}" fill="rgba(255,255,255,0.05)"/>
  <g transform="rotate(${angle} ${width / 2} ${height / 2})">
    <path d="M${width / 2 - 130} ${height / 2 + 110} a130 130 0 1 1 260 0 a104 104 0 1 1 -260 0" fill="rgba(255,255,255,0.14)"/>
  </g>
  <text x="${width / 2}" y="${height / 2 + 6}" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="30" font-weight="700" fill="rgba(255,255,255,0.92)" text-anchor="middle" letter-spacing="0.5">${label}</text>
  <text x="${width / 2}" y="${height / 2 + 48}" font-family="Inter, Segoe UI, sans-serif" font-size="16" font-weight="600" fill="rgba(255,255,255,0.6)" text-anchor="middle" letter-spacing="2">${category.toUpperCase()}</text>
</svg>`
  return `data:image/svg+xml,${encode(svg)}`
}
